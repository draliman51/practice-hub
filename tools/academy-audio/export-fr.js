// Collects every French word / sentence shown on the site (they are tappable) → one clip each, keyed like frKey() in app.js.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..', 'academy');
global.window = {};
['data.js', 'data-en4.js', 'data-en6.js', 'data-fr.js'].forEach(f => require(path.join(ROOT, f)));
const D = window.APA_DATA, seen = new Map();
const frKey = t => { t = String(t).replace(/…+/g, ' ').replace(/_+/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase(); let h = 5381; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) >>> 0; return 'fr/' + h.toString(36) + t.length.toString(36); };
const clean = t => t.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/…+/g, ' ').replace(/_+/g, ' ').replace(/\s+/g, ' ').trim();
const take = html => { String(html || '').replace(/<b class="fr">(.*?)<\/b>/g, (_, x) => { const t = clean(x); if (/[a-zà-ÿ0-9]/i.test(t) && !seen.has(frKey(t))) seen.set(frKey(t), t); return ''; }); };
const viz = v => { if (!v) return; if (v.kind === 'pics') v.items.forEach(it => it.fr && take(`<b class="fr">${it.fr}</b>`)); if (v.kind === 'text' && v.lang !== 'en') { take(`<b class="fr">${v.title}</b>`); v.html.split(/(?<=[.!?])\s+/).forEach(x => take(`<b class="fr">${x}</b>`)); } };
const question = q => { take(q.q); (q.opts || []).forEach(take); take(q.ex); viz(q.v); if (q.sol) { take(q.sol.ask); q.sol.steps.forEach(take); viz(q.sol.v); } };
for (const g of [4, 6]) { const c = D[g].subjects.french; if (!c) continue;
  c.lessons.forEach(l => { l.blocks.forEach(b => { take(b.h); take(b.p); take(b.tip); viz(b.v); }); if (l.id !== 'fr6-order') for (let i = 0; i < 4000; i++) question(l.gen()); });   // practice questions (the shuffled word-order sentences are skipped: they are random)
  c.exam.forEach(question); }
const items = [...seen].map(([k, t]) => ({ path: k, segs: [{ t, fr: 1 }] }));
fs.writeFileSync(process.argv[2] || 'items-fr.json', JSON.stringify(items));
console.log(items.length, 'French clips,', items.reduce((a, x) => a + x.segs[0].t.length, 0), 'characters');
