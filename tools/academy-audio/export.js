// Builds the exact text that the "Listen" buttons read, for every lesson and every solved question.
// Output: JSON list of { path, segs: [{ t, fr }] }   (fr = French segment)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..', 'academy');
global.window = {};
['data.js', 'data-en4.js', 'data-en6.js', 'data-fr.js', 'data-sci.js'].forEach(f => require(path.join(ROOT, f)));
const D = window.APA_DATA;
// text clean-up (same rules the page used when it read aloud)
const plainFr = h => String(h).replace(/<b class="fr">(.*?)<\/b>/g, '⟦$1⟧').replace(/<small>.*?<\/small>/g, ' ').replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<br\s*\/?>/g, '. ').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const plain = h => String(h).replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const EN = x => x.replace(/[✓✗◯•]/g, ' ').replace(/_{3,}/g, ' blank ').replace(/…/g, '. ').replace(/</g, ' is less than ').replace(/>/g, ' is greater than ').replace(/·/g, ' times ').replace(/²/g, ' squared ').replace(/³/g, ' cubed ').replace(/\bR(\d)/g, 'remainder $1').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/−/g, ' minus ').replace(/=/g, ' equals ').replace(/→/g, ', then ').replace(/\^(\w+)/g, ' to the power of $1 ').replace(/R(\d)/g, 'remainder $1').replace(/%/g, ' percent ').replace(/\//g, ' over ');
const segs = html => { const out = []; plainFr(html).split(/(⟦[^⟧]*⟧)/).forEach(seg => {
  if (seg.charAt(0) === '⟦') { const f = seg.slice(1, -1).replace(/…+/g, ' ').replace(/_+/g, ' ').trim(); if (/[a-zà-ÿ0-9]/i.test(f)) out.push({ t: f, fr: 1 }); return; }
  const t = (EN(seg).replace(/\(\?\)/g, ' ').replace(/ \? /g, ' what ').match(/.+?(?:[.!?]+(?=\s|$)|$)/g) || []).map(x => x.trim()).filter(x => /[a-z0-9]/i.test(x)).join(' ');
  if (t) out.push({ t }); }); return out; };
const tidy = x => plainFr(x).replace(/[.:]\s*$/, '');
const items = [];
for (const g of [4, 6]) for (const sid of Object.keys(D[g].subjects)) { const c = D[g].subjects[sid];
  c.lessons.forEach(l => { const parts = [l.title, l.intro].concat(l.blocks.map(x => x.v ? (x.v.kind === 'pics' ? x.v.items.filter(it => it.fr || it.w).map(it => (it.fr ? `<b class="fr">${it.fr}</b>` : it.w) + ', ' + (it.en || '')).join('. ') : x.v.kind === 'text' && x.v.lang === 'en' ? x.v.title + '. ' + x.v.paras.join(' ') : x.v.kind === 'text' ? [x.v.title].concat(x.v.html.split(/(?<=[.!?])\s+/)).map(y => `<b class="fr">${y}</b>`).join(' ') : '') : x.tip ? 'Remember: ' + x.tip : x.h + '. ' + x.p)).filter(Boolean);
    items.push({ path: `g${g}/${sid}/L-${l.id}`, segs: segs(parts.map(tidy).join('. ') + '.') }); });
  c.exam.forEach((q, i) => { const s = q.sol; if (!s) return; const ans = q.t === 'mcq' ? q.opts[q.a] : q.t === 'cmp' ? `${q.l} ${q.a} ${q.r}` : q.fields.map(f => [f.pre, f.a[0], f.post].filter(Boolean).join(' ')).join(' ');
    items.push({ path: `g${g}/${sid}/S-${i}`, segs: segs(['Question ' + (i + 1), q.q || `Compare ${q.l} and ${q.r}`, s.ask].concat(s.steps, ['The answer is ' + ans]).map(tidy).join('. ') + '.') }); }); }
fs.writeFileSync(process.argv[2] || 'items.json', JSON.stringify(items));
const chars = items.reduce((a, it) => a + it.segs.reduce((b, s) => b + s.t.length, 0), 0), L = items.filter(i => /\/L-/.test(i.path));
console.log(items.length, 'items,', chars, 'characters; lessons:', L.length, L.reduce((a, it) => a + it.segs.reduce((b, s) => b + s.t.length, 0), 0), 'chars');
