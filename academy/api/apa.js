// Asir Peaks Academy API — one endpoint, POST { action, ... }.
// Accounts + progress live in a Vercel Blob store (BLOB_READ_WRITE_TOKEN). Local dev: MEMORY_STORE=1.
const crypto = require('crypto');
const MEM = global.__apaMem || (global.__apaMem = new Map());
const TOKEN = () => process.env.BLOB_READ_WRITE_TOKEN || 'local-dev';
const hasStore = () => !!process.env.BLOB_READ_WRITE_TOKEN || !!process.env.MEMORY_STORE;
const hmac = s => crypto.createHmac('sha256', TOKEN()).update(String(s)).digest('hex');
const userPath = u => `apa/u/${hmac('user:' + u).slice(0, 40)}.json`;      // unguessable blob names
const ADMIN_PATH = () => `apa/sys/${hmac('admin').slice(0, 40)}.json`;
const pinHash = (u, pin) => hmac(`pin:${u}:${pin}`);
const blob = () => import('@vercel/blob');
// One-time support resets requested by the owner (applied once per account, then flagged).
const RESETS = { alin: '1500' };

async function listAll(prefix) {
  if (process.env.MEMORY_STORE) return [...MEM.keys()].filter(k => k.startsWith(prefix)).map(k => ({ pathname: k, url: 'mem:' + k }));
  const { list } = await blob(); const out = []; let cursor;
  do { const r = await list({ prefix, limit: 1000, cursor }); out.push(...r.blobs); cursor = r.hasMore ? r.cursor : undefined; } while (cursor);
  return out;
}
async function getJson(path) {
  if (process.env.MEMORY_STORE) return MEM.has(path) ? JSON.parse(MEM.get(path)) : null;
  const bs = await listAll(path); if (!bs.length) return null;
  const r = await fetch(bs[0].url + '?t=' + Date.now(), { cache: 'no-store' }); return r.ok ? await r.json() : null;
}
async function putJson(path, obj) {
  if (process.env.MEMORY_STORE) { MEM.set(path, JSON.stringify(obj)); return; }
  const { put } = await blob();
  await put(path, JSON.stringify(obj), { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json', cacheControlMaxAge: 0 });
}
async function delPath(path) {
  if (process.env.MEMORY_STORE) { MEM.delete(path); return; }
  const bs = await listAll(path); if (!bs.length) return; const { del } = await blob(); await del(bs.map(b => b.url));
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    if (req.body !== undefined) return resolve(typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {}));
    let s = ''; req.on('data', c => { s += c; if (s.length > 2e6) reject(new Error('too large')); }); req.on('end', () => { try { resolve(s ? JSON.parse(s) : {}); } catch (e) { reject(e); } }); req.on('error', reject);
  });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const okUser = u => /^[a-z0-9_]{3,20}$/.test(u || '');
const okPin = p => /^\d{4}$/.test(p || '');
const okEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e || '');
const pub = r => ({ name: r.name, username: r.username, email: r.email, gender: r.gender, age: r.age, grade: r.grade, done: r.done || {}, attempts: r.attempts || [], voice: r.voice || null, created: r.created, updated: r.updated, hasPin: !!r.pinHash });
function cleanProfile(p) {
  const name = String(p.name || '').trim().slice(0, 40), username = String(p.username || '').trim().toLowerCase(), email = String(p.email || '').trim().toLowerCase().slice(0, 120), age = parseInt(p.age, 10);
  if (!name) return { error: 'name' }; if (!okUser(username)) return { error: 'username' }; if (!okEmail(email)) return { error: 'email' }; if (!(age >= 6 && age <= 16)) return { error: 'age' };
  return { name, username, email, age, gender: p.gender === 'girl' ? 'girl' : 'boy', grade: Number(p.grade) === 6 ? 6 : 4 };
}
function mergeProgress(rec, done, attempts) {
  rec.done = rec.done || {}; rec.attempts = rec.attempts || [];
  if (done && typeof done === 'object') for (const k of Object.keys(done).slice(0, 80)) { const a = rec.done[k], b = done[k]; if (b && typeof b.best === 'number' && (!a || b.best > a.best || (b.date || 0) > (a.date || 0))) rec.done[k] = { best: Math.max(b.best, a ? a.best : 0), total: b.total, last: b.last, date: b.date }; }
  if (Array.isArray(attempts)) { const ids = new Set(rec.attempts.map(x => x.id)); for (const a of attempts.slice(-20)) if (a && a.id && !ids.has(a.id)) rec.attempts.push({ id: String(a.id).slice(0, 30), date: a.date, grade: a.grade, subj: ['french', 'english', 'science'].includes(a.subj) ? a.subj : undefined, range: Array.isArray(a.range) && a.range.length === 2 ? [a.range[0] | 0, a.range[1] | 0] : undefined, score: a.score, total: a.total, secs: a.secs, answers: Array.isArray(a.answers) ? a.answers.slice(0, 260) : [] }); rec.attempts.sort((x, y) => (x.date || 0) - (y.date || 0)); rec.attempts = rec.attempts.slice(-20); }
}
function applySeed(rec) { const p = RESETS[rec.username]; if (p && !rec.seedReset) { rec.pinHash = pinHash(rec.username, p); rec.seedReset = Date.now(); rec.fails = 0; rec.lockUntil = 0; return true; } return false; }
async function adminOk(key) {
  const k = String(key || ''); if (!k) return false;
  if (process.env.ADMIN_PASSCODE) return k === process.env.ADMIN_PASSCODE;
  const a = await getJson(ADMIN_PATH()); return !!a && a.hash === hmac('adminkey:' + k);
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store, max-age=0'); res.setHeader('Content-Type', 'application/json; charset=utf-8');
  const send = (code, obj) => res.status(code).end(JSON.stringify(obj));
  try {
    if (req.method !== 'POST') return send(405, { error: 'method' });
    if (!hasStore()) return send(503, { error: 'nostore' });
    const b = await readBody(req), act = b.action, now = Date.now();
    const username = String(b.username || (b.profile && b.profile.username) || '').trim().toLowerCase();

    if (act === 'signup' || act === 'migrate') {
      const p = cleanProfile(b.profile || {}); if (p.error) return send(400, { error: p.error });
      const pin = String(b.pin || ''); if (act === 'signup' && !okPin(pin)) return send(400, { error: 'pin' });
      const ex = await getJson(userPath(p.username));
      if (ex) {
        if (act === 'signup') return send(409, { error: 'taken' });
        // migrate of an account that already exists: only merge progress when the passcode matches
        if (ex.pinHash && okPin(pin) && ex.pinHash === pinHash(p.username, pin)) { mergeProgress(ex, b.profile.done, b.profile.attempts); ex.updated = now; await putJson(userPath(p.username), ex); }
        return send(200, { ok: true, existed: true });
      }
      const rec = Object.assign(p, { pinHash: okPin(pin) ? pinHash(p.username, pin) : null, done: {}, attempts: [], created: now, updated: now });
      if (act === 'migrate') mergeProgress(rec, b.profile.done, b.profile.attempts);
      applySeed(rec); await putJson(userPath(p.username), rec);
      return send(200, { ok: true, profile: pub(rec) });
    }

    if (act === 'signin' || act === 'save') {
      if (!okUser(username) || !okPin(b.pin)) return send(400, { error: 'bad' });
      const rec = await getJson(userPath(username)); if (!rec) return send(404, { error: 'notfound' });
      let dirty = applySeed(rec);
      if (rec.lockUntil && rec.lockUntil > now) return send(429, { error: 'locked' });
      if (!rec.pinHash) { rec.pinHash = pinHash(username, b.pin); dirty = true; }           // legacy account: first passcode sticks
      if (rec.pinHash !== pinHash(username, b.pin)) { rec.fails = (rec.fails || 0) + 1; if (rec.fails >= 8) { rec.lockUntil = now + 5 * 60000; rec.fails = 0; } await putJson(userPath(username), rec); return send(401, { error: 'wrong' }); }
      if (rec.fails) { rec.fails = 0; dirty = true; }
      if (act === 'save') { mergeProgress(rec, b.done, b.attempts); if (b.grade === 4 || b.grade === 6) rec.grade = b.grade; if (b.voice && typeof b.voice === 'object') rec.voice = { mode: b.voice.mode === 'device' ? 'device' : 'natural', accent: /^en-(US|GB|AU|IN)$/.test(b.voice.accent) ? b.voice.accent : 'en-US', name: String(b.voice.name || '').slice(0, 80), rate: ['slow', 'normal', 'fast'].includes(b.voice.rate) ? b.voice.rate : 'normal', pitch: ['low', 'normal', 'high'].includes(b.voice.pitch) ? b.voice.pitch : 'normal' }; dirty = true; }
      if (dirty || now - (rec.updated || 0) > 6e5) { rec.updated = now; await putJson(userPath(username), rec); }
      return send(200, { ok: true, profile: pub(rec) });
    }

    if (act === 'admin.status') { const a = process.env.ADMIN_PASSCODE ? true : !!(await getJson(ADMIN_PATH())); return send(200, { ok: true, setup: a }); }
    if (act === 'admin.setup') {
      if (process.env.ADMIN_PASSCODE || await getJson(ADMIN_PATH())) return send(409, { error: 'exists' });
      const k = String(b.key || ''); if (k.length < 6 || k.length > 64) return send(400, { error: 'short' });
      await putJson(ADMIN_PATH(), { hash: hmac('adminkey:' + k), created: now }); return send(200, { ok: true });
    }
    if (/^admin\./.test(act || '')) {
      if (!(await adminOk(b.key))) { await sleep(600); return send(403, { error: 'admin' }); }
      if (act === 'admin.list') { const bs = await listAll('apa/u/'); const recs = process.env.MEMORY_STORE ? bs.map(x => JSON.parse(MEM.get(x.pathname))) : (await Promise.all(bs.map(x => fetch(x.url + '?t=' + now, { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null)))).filter(Boolean); return send(200, { ok: true, users: recs.map(r => Object.assign(pub(r), { locked: !!(r.lockUntil && r.lockUntil > now) })).sort((x, y) => x.name.localeCompare(y.name)) }); }
      if (act === 'admin.changekey') { if (process.env.ADMIN_PASSCODE) return send(400, { error: 'env' }); const k = String(b.newKey || ''); if (k.length < 6 || k.length > 64) return send(400, { error: 'short' }); await putJson(ADMIN_PATH(), { hash: hmac('adminkey:' + k), created: now }); return send(200, { ok: true }); }
      if (act === 'admin.create') { const p = cleanProfile(b.profile || {}); if (p.error) return send(400, { error: p.error }); if (!okPin(b.pin)) return send(400, { error: 'pin' }); if (await getJson(userPath(p.username))) return send(409, { error: 'taken' }); const rec = Object.assign(p, { pinHash: pinHash(p.username, b.pin), done: {}, attempts: [], created: now, updated: now, seedReset: now }); await putJson(userPath(p.username), rec); return send(200, { ok: true, profile: pub(rec) }); }
      if (!okUser(username)) return send(400, { error: 'username' });
      const rec = await getJson(userPath(username)); if (!rec) return send(404, { error: 'notfound' });
      if (act === 'admin.delete') { await delPath(userPath(username)); return send(200, { ok: true }); }
      if (act === 'admin.reset') { if (!okPin(b.pin)) return send(400, { error: 'pin' }); rec.pinHash = pinHash(username, b.pin); rec.fails = 0; rec.lockUntil = 0; rec.seedReset = rec.seedReset || now; }
      else if (act === 'admin.update') { const p = cleanProfile(Object.assign({}, rec, b.profile || {}, { username })); if (p.error) return send(400, { error: p.error }); Object.assign(rec, p); }
      else if (act === 'admin.clear') { rec.done = {}; rec.attempts = []; rec.cleared = now; }
      else return send(400, { error: 'action' });
      rec.updated = now; await putJson(userPath(username), rec); return send(200, { ok: true, profile: pub(rec) });
    }
    return send(400, { error: 'action' });
  } catch (e) { return send(500, { error: 'server', detail: String(e && e.message || e) }); }
};
