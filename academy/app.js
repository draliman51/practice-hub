/* Asir Peaks Academy — app */
(function () {
  'use strict';
  const DATA = window.APA_DATA, KEY = 'apa.v1', CONTACT = 'dr.alim0051@gmail.com';
  const $ = (s, r) => (r || document).querySelector(s);
  const app = $('#app');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plainFr = h => String(h).replace(/<b class="fr">(.*?)<\/b>/g, '⟦$1⟧').replace(/<small>.*?<\/small>/g, ' ').replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<br\s*\/?>/g, '. ').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const plain = h => String(h).replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const pickOne = a => a[Math.floor(Math.random() * a.length)];

  /* ── storage ── */
  let mem = { profiles: {}, current: null, theme: null, lang: 'ar' };
  try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.profiles) mem = Object.assign(mem, s); } catch (e) { }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { } };
  const me = () => mem.current && mem.profiles[mem.current] || null;
  /* ── server sync (accounts + progress live on the server; this device keeps a copy) ── */
  async function api(action, body) {
    try {
      const r = await fetch('/api/apa', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ action }, body || {})) });
      if (r.status >= 500 || !/json/.test(r.headers.get('content-type') || '')) return null;
      return await r.json();
    } catch (e) { return null; }
  }
  function adopt(username, sp, pin) {
    const loc = mem.profiles[username] || {}, p = { name: sp.name, username, email: sp.email, gender: sp.gender, age: sp.age, grade: sp.grade, pin, synced: true, voice: loc.voice || sp.voice || undefined, seen: loc.seen || undefined, done: Object.assign({}, sp.done), attempts: (sp.attempts || []).slice() };
    Object.keys(loc.done || {}).forEach(k => { if (!p.done[k] || loc.done[k].best > p.done[k].best) p.done[k] = loc.done[k]; });
    const ids = new Set(p.attempts.map(a => a.id)); (loc.attempts || []).forEach(a => { if (!ids.has(a.id)) p.attempts.push(a); });
    p.attempts.sort((a, b) => (a.date || 0) - (b.date || 0)); p.attempts = p.attempts.slice(-20);
    mem.profiles[username] = p; return p;
  }
  let pushT = null;
  function pushSoon(withGrade) {
    const p = me(); if (!p || !p.pin) return; clearTimeout(pushT);
    pushT = setTimeout(() => api('save', { username: p.username, pin: p.pin, done: p.done, attempts: p.attempts, voice: p.voice, grade: withGrade ? p.grade : undefined }), 600);
  }
  async function bootSync() {
    for (const u of Object.keys(mem.profiles)) { const p = mem.profiles[u]; if (!p.synced) { const r = await api('migrate', { profile: p, pin: p.pin || '' }); if (r === null) return; if (r.ok) p.synced = true; } }
    save(); const p = me(); if (!p) return;
    const kick = gone => { if (gone) delete mem.profiles[p.username]; mem.current = null; run = null; save(); location.hash = '#/auth/in'; render(); };
    if (!p.pin) return kick(false);                       // older account without a passcode: sign in again to set one
    const r = await api('signin', { username: p.username, pin: p.pin });
    if (r && r.ok) { adopt(p.username, r.profile, p.pin); save(); pushSoon(); if (!run) render(true); }
    else if (r && (r.error === 'wrong' || r.error === 'notfound')) kick(r.error === 'notfound');
  }
  if (!mem.theme) mem.theme = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';

  /* ── public text (Arabic / English) ── */
  const T = {
    ar: {
      name: 'أكاديمية قمم عسير', tag: 'نصعد بالعلم… قمةً قمة', sub: 'منصة تعليمية للمنهج الأمريكي للمرحلة الابتدائية: شرح مبسّط بالصوت والصورة، تمارين فورية، واختبارات بتقارير واضحة.',
      start: 'ابدأ الآن', signin: 'تسجيل الدخول', how: 'كيف تعمل المنصة؟',
      s1: 'اختر صفّك', s1d: 'الصف الرابع أو السادس.', s2: 'تعلّم وتمرّن', s2d: 'دروس قصيرة مع شرح صوتي وتمارين تُصحَّح فوراً.', s3: 'اختبر نفسك', s3d: 'اختبار شامل ينتهي بتقرير ومفتاح إجابات.',
      grades: 'الصفوف المتاحة', g4: 'الصف الرابع', g6: 'الصف السادس', math: 'الرياضيات', french: 'اللغة الفرنسية', english: 'اللغة الإنجليزية', lessons: 'دروس', questions: 'سؤال اختبار',
      about: 'من نحن', aboutText: 'علي بن منصور، والدٌ لطفلين، شغوفٌ بالتقنية.', contact: 'للتواصل', chooseGrade: 'اختر الصف', chooseGradeSub: 'اختر صفّك الدراسي لنجهّز لك مقرراتك.',
      back: 'رجوع', signup: 'حساب جديد', haveAcc: 'لدي حساب', childName: 'اسم الطالب/ـة', username: 'اسم المستخدم', usernameHint: 'أحرف إنجليزية وأرقام، 3 خانات على الأقل', email: 'بريد وليّ الأمر', iam: 'أنا', boy: 'ولد', girl: 'بنت', age: 'العمر', grade: 'الصف',
      create: 'أنشئ حسابي', enter: 'دخول', deviceNote: 'يُحفظ حسابك وتقدّمك في المنصة، فتدخل من أي جهاز باسم المستخدم والباسكود. يمكن تسجيل أكثر من طفل بالبريد نفسه بأسماء مستخدمين مختلفة.',
      eName: 'اكتب اسم الطالب.', eUser: 'اسم المستخدم: أحرف إنجليزية وأرقام فقط (3 خانات أو أكثر).', eTaken: 'اسم المستخدم مستخدم من قبل. اختر اسماً آخر.', eEmail: 'اكتب بريداً إلكترونياً صحيحاً.', eAge: 'اكتب العمر (من 6 إلى 16).', ePin: 'الباسكود يجب أن يكون 4 أرقام.', eNo: 'اسم المستخدم أو الباسكود غير صحيح.', eLock: 'محاولات كثيرة خاطئة. انتظر 5 دقائق ثم حاول مرة أخرى.', wait: 'لحظة…', admin: 'مسؤول النظام', pin: 'الباسكود (4 أرقام)', pinHint: 'احفظه جيداً: ستدخل به في كل مرة',
      rights: 'أكاديمية قمم عسير', after: 'بعد الدخول تكون الدروس والاختبارات باللغة الإنجليزية.'
    },
    en: {
      name: 'Asir Peaks Academy', tag: 'Climbing to the top, one peak at a time', sub: 'A learning platform for the American elementary curriculum: simple lessons with audio and pictures, instant practice, and exams with clear reports.',
      start: 'Get started', signin: 'Sign in', how: 'How it works',
      s1: 'Choose your grade', s1d: 'Grade 4 or Grade 6.', s2: 'Learn & practice', s2d: 'Short lessons with audio and instantly checked exercises.', s3: 'Test yourself', s3d: 'A full exam that ends with a report and answer key.',
      grades: 'Available grades', g4: 'Grade 4', g6: 'Grade 6', math: 'Mathematics', french: 'French', english: 'English', lessons: 'lessons', questions: 'exam questions',
      about: 'About us', aboutText: 'Ali bin Mansour — a father of two with a passion for technology.', contact: 'Contact', chooseGrade: 'Choose your grade', chooseGradeSub: 'Pick your grade and we will get your subjects ready.',
      back: 'Back', signup: 'New account', haveAcc: 'I have an account', childName: "Student's name", username: 'Username', usernameHint: 'English letters and numbers, at least 3', email: "Parent's email", iam: 'I am a', boy: 'Boy', girl: 'Girl', age: 'Age', grade: 'Grade',
      create: 'Create my account', enter: 'Sign in', deviceNote: 'Your account and progress are saved on the platform, so you can sign in from any device with your username and passcode. Several children can share one email with different usernames.',
      eName: "Enter the student's name.", eUser: 'Username: English letters and numbers only (3 or more).', eTaken: 'This username is already taken. Choose another one.', eEmail: 'Enter a valid email address.', eAge: 'Enter an age from 6 to 16.', ePin: 'The passcode must be 4 digits.', eNo: 'Wrong username or passcode.', eLock: 'Too many wrong tries. Wait 5 minutes and try again.', wait: 'One moment…', admin: 'System admin', pin: 'Passcode (4 digits)', pinHint: 'Remember it: you will use it every time you sign in',
      rights: 'Asir Peaks Academy', after: 'After signing in, lessons and exams are in English.'
    }
  };
  const t = k => T[mem.lang][k];
  const CHEERS = ['Great job! 🌟', 'You got it! 🎉', 'Super work! 💪', 'Brilliant! ✨', 'Yes! Keep climbing! 🏔️', 'Awesome thinking! 🧠'];
  const NUDGE = ['Not yet — let’s look together.', 'Good try! Here is how it works.', 'Almost! Check the steps.'];

  /* ── answers ── */
  const SUPS = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
  function norm(s) {
    return String(s == null ? '' : s).toLowerCase().trim()
      .replace(/[⁰¹²³⁴-⁹]/g, c => '^' + SUPS[c]).replace(/(\d)\s+(\d)/g, '$1_$2')
      .replace(/[\s$%,]/g, '').replace(/[×·]/g, '*').replace(/−/g, '-').replace(/\.$/, '');
  }
  const loose = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘`´]/g, "'").replace(/œ/g, 'oe').replace(/[-‐–!?]/g, '');
  function same(a, b) { a = norm(a); b = norm(b); if (a === '' || b === '') return false; if (a === b) return true; if (/[a-z]{2}/.test(b) && !/\d/.test(b) && loose(a) === loose(b)) return true; const x = Number(a), y = Number(b); return isFinite(x) && isFinite(y) && Math.abs(x - y) < 1e-9; }
  function isRight(q, ans) {
    if (ans == null) return false;
    if (q.t === 'mcq') return ans === q.a;
    if (q.t === 'cmp') return ans === q.a;
    return q.fields.every((fl, i) => fl.a.some(x => same(x, (ans || [])[i])));
  }
  function answered(q, ans) { if (ans == null) return false; if (q.t === 'inp') return q.fields.every((_, i) => String((ans || [])[i] || '').trim() !== ''); return true; }
  const fieldTxt = (fl, v) => `${fl.pre ? fl.pre + ' ' : ''}${v}${fl.post ? ' ' + fl.post : ''}`;
  function correctHTML(q) {
    if (q.t === 'mcq') return q.opts[q.a];
    if (q.t === 'cmp') return `${esc(q.l)} <b>${esc(q.a)}</b> ${esc(q.r)}`;
    return q.fields.map(fl => esc(fieldTxt(fl, fl.a[0]))).join(q.fields.some(x => x.pre && !/^\$/.test(x.pre)) ? ' &nbsp;·&nbsp; ' : ' ');
  }
  function givenHTML(q, ans) {
    if (!answered(q, ans) && !(q.t === 'inp' && ans && ans.some(x => x))) return '<i>No answer</i>';
    if (q.t === 'mcq') return q.opts[ans];
    if (q.t === 'cmp') return `${esc(q.l)} <b>${esc(ans)}</b> ${esc(q.r)}`;
    return q.fields.map((fl, i) => esc(fieldTxt(fl, (ans[i] || '—')))).join(q.fields.some(x => x.pre && !/^\$/.test(x.pre)) ? ' &nbsp;·&nbsp; ' : ' ');
  }

  /* ── visuals ── */
  const SV = (inner) => `<svg viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">${inner}</svg>`;
  const SVGS = {
    skirt: SV('<rect x="20" y="10" width="24" height="7" rx="2" fill="#7A3E8E"/><path d="M20 17h24l12 36H8z" fill="#B865C9"/><path d="M26 17l-5 36M38 17l5 36M32 17v36" stroke="#7A3E8E" stroke-width="2" fill="none"/>'),
    eraser: SV('<g transform="rotate(-25 32 32)"><rect x="8" y="22" width="48" height="22" rx="4" fill="#F4A6B8"/><rect x="8" y="22" width="18" height="22" rx="4" fill="#5B8DD6"/><rect x="22" y="22" width="6" height="22" fill="#fff"/></g>'),
    case: SV('<rect x="5" y="20" width="54" height="26" rx="12" fill="#2E8B6B"/><path d="M11 33h42" stroke="#F3ECDD" stroke-width="3" stroke-dasharray="3 3"/><circle cx="53" cy="33" r="4" fill="#D19A35"/>'),
    table: SV('<rect x="6" y="20" width="52" height="8" rx="2" fill="#B5793C"/><rect x="11" y="28" width="6" height="28" fill="#8C5A28"/><rect x="47" y="28" width="6" height="28" fill="#8C5A28"/>'),
    bottle: SV('<rect x="27" y="4" width="10" height="7" rx="2" fill="#2E6B9E"/><path d="M26 12h12v6c6 4 7 8 7 14v24a4 4 0 0 1-4 4H23a4 4 0 0 1-4-4V32c0-6 1-10 7-14z" fill="#8FD0F0"/><rect x="19" y="34" width="26" height="12" fill="#fff" opacity=".85"/>')
  };
  function viz(v) {
    if (!v) return '';
    if (v.kind === 'area') return `<div class="viz"><table class="area"><tr><td class="hd"></td>${v.cols.map(c => `<td class="hd">${esc(typeof c === 'number' ? c.toLocaleString('en-US') : c)}</td>`).join('')}</tr>${v.rows.map((r, i) => `<tr><td class="hd">${esc(r)}</td>${v.cells[i].map(c => `<td class="${c === '?' ? 'miss' : ''}">${esc(typeof c === 'number' ? c.toLocaleString('en-US') : c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
    if (v.kind === 'vmul') return `<div class="viz"><div class="vmul"><span>${v.a}</span><span>× ${v.b}</span><hr>${v.steps ? v.steps.map(s => `<span class="st">${s.toLocaleString('en-US')}</span>`).join('') + `<hr><span><b>${v.ans.toLocaleString('en-US')}</b></span>` : '<span class="q">?</span>'}</div></div>`;
    if (v.kind === 'bar') return `<div class="viz"><div class="tape">${Array(Math.min(v.n, 10)).fill(0).map(() => `<i>${v.val}</i>`).join('')}</div><small>${v.n} groups of ${v.val}</small></div>`;
    if (v.kind === 'pct') return `<div class="viz"><div class="pct"><i style="width:${v.p}%"></i><b>${v.label || v.p + '%'}</b></div><small>0% &nbsp;—&nbsp; 100%</small></div>`;
    if (v.kind === 'pow') return `<div class="viz"><div class="pow">${Array(v.e).fill(`<i>${v.b}</i>`).join('<u>×</u>')}</div><small>${v.b} is multiplied ${v.e} times</small></div>`;
    if (v.kind === 'frac') return `<div class="viz"><div class="expr"><span class="fr"><i>${v.top}</i><i>${v.bot}</i></span></div></div>`;
    if (v.kind === 'pics') return `<div class="viz"><div class="pics ${v.big ? 'big' : ''}">${v.items.map(it => `<figure><span class="pic">${it.p.indexOf('svg:') === 0 ? SVGS[it.p.slice(4)] || '' : it.p}</span>${it.fr ? `<figcaption><b class="fr">${it.fr}</b>${it.en ? `<small>${it.en}</small>` : ''}</figcaption>` : it.w ? `<figcaption><b>${it.w}</b>${it.en ? `<small>${it.en}</small>` : ''}</figcaption>` : ''}</figure>`).join('')}</div></div>`;
    if (v.kind === 'text' && v.lang === 'en') return `<div class="viz"><details class="passage en" ${v.fold ? '' : 'open'}><summary>📖 ${v.fold ? 'Tap to read the passage: ' : ''}<b>${v.title}</b></summary>${v.paras.map((x, i) => `<p><sup>[${i + 1}]</sup> ${x}</p>`).join('')}</details></div>`;
    if (v.kind === 'text') return `<div class="viz"><div class="passage"><h4><b class="fr">${v.title}</b></h4><p>${v.html.split(/(?<=[.!?])\s+/).map(x => `<b class="fr">${x}</b>`).join(' ')}</p></div></div>`;
    if (v.kind === 'expr') return `<div class="viz"><div class="expr">${v.html}</div></div>`;
    return '';
  }

  /* ── speech (each account keeps its own voice settings) ── */
  const ACCENTS = [['en-US', '🇺🇸 American'], ['en-GB', '🇬🇧 British'], ['en-AU', '🇦🇺 Australian'], ['en-IN', '🇮🇳 Indian']];
  const RATES = { slow: 0.8, normal: 1, fast: 1.15 };
  const voicePrefs = () => Object.assign({ mode: 'natural', accent: 'en-US', name: '', rate: 'normal' }, (me() || {}).voice || {});
  const NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|rocko|shelley|grandma|grandpa|eddy|flo\b|reed|sandy|espeak|compact|pipe organ|deranged|hysterical|princess/i;
  const allVoices = () => ('speechSynthesis' in window ? speechSynthesis.getVoices() : []).filter(v => /^en/i.test(v.lang) && !NOVELTY.test(v.name));
  const vq = v => (/natural|neural|premium|enhanced|siri/i.test(v.name) ? 4 : 0) + (/google|samantha|daniel|karen|aria|jenny|libby|sonia|rishi|moira/i.test(v.name) ? 2 : 0) + (v.localService ? 0 : 1);
  const accentVoices = acc => allVoices().filter(v => v.lang.replace('_', '-').toLowerCase() === acc.toLowerCase()).sort((a, b) => vq(b) - vq(a));
  function pickVoice(vp) { const list = accentVoices(vp.accent); return (vp.name && allVoices().find(v => v.name === vp.name)) || list[0] || allVoices().sort((a, b) => vq(b) - vq(a))[0] || null; }

  const frVoice = () => ('speechSynthesis' in window ? speechSynthesis.getVoices() : []).filter(x => /^fr/i.test(x.lang) && !NOVELTY.test(x.name)).sort((a, b) => (vq(b) + (/fr[-_]FR/i.test(b.lang) ? 3 : 0) + (/thomas|amélie|amelie|audrey|aurélie|marie|denise|henri|google/i.test(b.name) ? 2 : 0)) - (vq(a) + (/fr[-_]FR/i.test(a.lang) ? 3 : 0) + (/thomas|amélie|amelie|audrey|aurélie|marie|denise|henri|google/i.test(a.name) ? 2 : 0)))[0] || null;
  let speaking = false, speakToken = 0, speakHash = '';
  function speak(text) {
    if (!('speechSynthesis' in window)) { toast('Audio is not supported on this browser.'); return; }
    if (speaking) { speakToken = 0; stopClip(); if ('speechSynthesis' in window) speechSynthesis.cancel(); speaking = false; syncSpeak(); return; }
    speakHash = location.hash;
    const EN = x => x.replace(/[✓✗◯•]/g, ' ').replace(/…/g, '. ').replace(/</g, ' is less than ').replace(/>/g, ' is greater than ').replace(/·/g, ' times ').replace(/²/g, ' squared ').replace(/³/g, ' cubed ').replace(/\bR(\d)/g, 'remainder $1').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/−/g, ' minus ').replace(/=/g, ' equals ').replace(/→/g, ', then ').replace(/\^(\w+)/g, ' to the power of $1 ').replace(/R(\d)/g, 'remainder $1').replace(/%/g, ' percent ').replace(/\//g, ' over ');
    const vp = voicePrefs(), v = pickVoice(vp), fv = frVoice(), parts = [];
    plainFr(text).split(/(⟦[^⟧]*⟧)/).forEach(seg => {
      if (seg.charAt(0) === '⟦') { const f = seg.slice(1, -1).replace(/…+/g, ' ').replace(/_+/g, ' ').trim(); if (/[a-zà-ÿ0-9]/i.test(f)) parts.push({ t: f, fr: 1 }); return; }
      (EN(seg).replace(/\(\?\)/g, ' ').replace(/ \? /g, ' what ').match(/.+?(?:[.!?]+(?=\s|$)|$)/g) || []).map(x => x.trim()).filter(x => /[a-z0-9]/i.test(x)).forEach(x => parts.push({ t: x }));
    });
    if (!parts.length) return;
    speechSynthesis.cancel(); speaking = true; syncSpeak();
    const token = speakToken = Date.now();
    setTimeout(() => {                                   // small gap after cancel(): avoids clipped / garbled starts
      if (token !== speakToken) return;
      parts.forEach((txt, k) => {
        const u = new SpeechSynthesisUtterance(txt.t);
        if (txt.fr) { u.lang = fv ? fv.lang : 'fr-FR'; if (fv) u.voice = fv; u.rate = (RATES[vp.rate] || 1) * 0.9; } else { u.lang = v ? v.lang : vp.accent; if (v) u.voice = v; u.rate = RATES[vp.rate] || 1; }
        u.pitch = 1; u.volume = 1;
        if (k === parts.length - 1) u.onend = () => { if (token === speakToken) { speaking = false; syncSpeak(); } };
        u.onerror = () => { if (token === speakToken) { speaking = false; syncSpeak(); } };
        speechSynthesis.speak(u);
      });
    }, 120);
  }
  /* recorded natural-voice clips (audio/…mp3, listed in audio/index.js); the device voice is the fallback */
  const CLIPS = window.APA_AUDIO || {}; let clip = null;
  function stopClip() { if (clip) { try { clip.pause(); } catch (e) { } clip = null; } }
  function playClip(key, fallback) {
    if (speaking) { stopClip(); if ('speechSynthesis' in window) speechSynthesis.cancel(); speaking = false; speakToken = 0; syncSpeak(); return; }
    const vp = voicePrefs(); if (!CLIPS[key] || vp.mode === 'device') return fallback();
    const a = new Audio('audio/' + key + '.mp3'); clip = a; speakHash = location.hash; speaking = true; syncSpeak();
    a.preservesPitch = true; a.playbackRate = ({ slow: 0.85, normal: 1, fast: 1.2 })[vp.rate] || 1;
    const done = () => { if (clip === a) { clip = null; speaking = false; syncSpeak(); } };
    a.onended = done; a.onerror = () => { if (clip === a) { done(); toast('Could not load the recording. Check your connection.'); } };
    const pr = a.play(); if (pr && pr.catch) pr.catch(() => { if (clip === a) done(); });
  }
  function syncSpeak() { const t2 = $('[data-act="vtest"]'); if (t2) t2.innerHTML = speaking ? '⏹ Stop' : '▶ Test the voice'; const b = $('[data-act="listen"]'); if (b) { b.classList.toggle('on', speaking); b.innerHTML = speaking ? '⏹ Stop' : b.dataset.sol != null ? '🔊 Listen to the solution' : '🔊 Listen to the lesson'; } }
  if ('speechSynthesis' in window) { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => { if (location.hash.indexOf('#/settings') === 0) render(true); }; }
  function toast(msg) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; document.body.appendChild(d); setTimeout(() => d.remove(), 3200); }

  /* ── state for running practice / exam ── */
  let run = null, authTab = 'up', authErr = '';
  const subjOf = (g, id) => DATA[g].subjects[id] || DATA[g].subjects.math;
  const course = () => { const p = me(); return p ? subjOf(p.grade, p.subj) : null; };
  const subjId = () => { const p = me(); return p && DATA[p.grade].subjects[p.subj] ? p.subj : 'math'; };
  const allLessons = g => Object.keys(DATA[g].subjects).reduce((a, k) => a.concat(DATA[g].subjects[k].lessons), []);

  /* ── layout ── */
  function header(pub) {
    const p = me();
    return `<header class="top"><a class="brand" href="#/${p && !pub ? 'subjects' : ''}"><img src="logo.webp" alt=""><span>${pub ? esc(t('name')) : 'Asir Peaks<i class="hide-s"> Academy</i>'}</span></a><nav>
      ${pub ? `<button class="chip" data-act="lang" aria-label="Language">${mem.lang === 'ar' ? 'English' : 'العربية'}</button>` : ''}
      ${p && !pub ? `<a class="chip" href="#/reports">📊 <span class="hide-s">My reports</span></a><a class="chip icon" href="#/settings" aria-label="Voice settings" title="Voice settings">🎚</a>` : ''}
      <button class="chip icon" data-act="theme" aria-label="Light or dark mode">${mem.theme === 'dark' ? '☀️' : '🌙'}</button>
      ${p && !pub ? `<button class="chip" data-act="out" title="Sign out">${p.gender === 'girl' ? '👧' : '👦'} <span class="hide-s">${esc(p.name.split(' ')[0])} ·</span> Exit</button>` : ''}
    </nav></header>`;
  }
  const crumb = (items) => `<div class="crumb">${items.map(([l, h]) => h ? `<a href="${h}">${l}</a>` : `<span>${l}</span>`).join('<i>›</i>')}</div>`;

  /* ── public pages ── */
  function vHome() {
    const p = me(), cnt = g => ({ lessons: allLessons(g), exam: Object.keys(DATA[g].subjects).reduce((a, k) => a.concat(DATA[g].subjects[k].exam), []) });
    return header(true) + `<main class="pub">
      <section class="hero"><div class="hero-art"><img src="logo.webp" alt="${esc(t('name'))}"></div>
        <div class="hero-txt"><p class="eyebrow">${esc(t('tag'))}</p><h1>${esc(t('name'))}</h1><p class="lead">${esc(t('sub'))}</p>
        <div class="cta">${p ? `<a class="btn big" href="#/subjects">${mem.lang === 'ar' ? 'متابعة التعلّم' : 'Continue learning'} — ${esc(p.name.split(' ')[0])}</a>` : `<a class="btn big" href="#/grades">${esc(t('start'))}</a><a class="btn ghost big" href="#/auth/in">${esc(t('signin'))}</a>`}</div></div>
      </section>
      <div class="zig" aria-hidden="true"></div>
      <section><h2>${esc(t('how'))}</h2><div class="steps">
        <div class="card step"><b>1</b><h3>${esc(t('s1'))}</h3><p>${esc(t('s1d'))}</p></div>
        <div class="card step"><b>2</b><h3>${esc(t('s2'))}</h3><p>${esc(t('s2d'))}</p></div>
        <div class="card step"><b>3</b><h3>${esc(t('s3'))}</h3><p>${esc(t('s3d'))}</p></div></div></section>
      <section><h2>${esc(t('grades'))}</h2><div class="grid2">${[4, 6].map(g => `<a class="card grade" href="#/auth/up/${g}"><span class="gnum">${g}</span><div><h3>${esc(t('g' + g))}</h3><p>${esc(t('math'))} · ${esc(t('english'))} · ${esc(t('french'))} · ${cnt(g).lessons.length} ${esc(t('lessons'))} · ${cnt(g).exam.length} ${esc(t('questions'))}</p></div></a>`).join('')}</div></section>
      <section class="about" id="about"><div class="card"><h2>${esc(t('about'))}</h2><p class="lead">${esc(t('aboutText'))}</p></div>
        <div class="card"><h2>${esc(t('contact'))}</h2><p><a class="mail" href="mailto:${CONTACT}" dir="ltr">✉️ ${CONTACT}</a></p></div></section>
      <footer>© ${new Date().getFullYear()} ${esc(t('rights'))} · <a href="#/admin">${esc(t('admin'))}</a></footer></main>`;
  }
  function vGrades() {
    return header(true) + `<main class="pub narrow"><a class="backlink" href="#/">‹ ${esc(t('back'))}</a><h1>${esc(t('chooseGrade'))}</h1><p class="lead">${esc(t('chooseGradeSub'))}</p>
      <div class="grid2">${[4, 6].map(g => `<a class="card grade tall" href="#/auth/up/${g}"><span class="gnum">${g}</span><div><h3>${esc(t('g' + g))}</h3><p>${esc(t('math'))} · ${esc(t('english'))} · ${esc(t('french'))}</p></div></a>`).join('')}</div></main>`;
  }
  function vAuth(tab, g) {
    authTab = tab === 'in' ? 'in' : 'up'; g = g === '6' ? 6 : g === '4' ? 4 : 0;
    const up = authTab === 'up';
    return header(true) + `<main class="pub narrow"><a class="backlink" href="#/grades">‹ ${esc(t('back'))}</a>
      <div class="card auth"><img class="auth-logo" src="logo.webp" alt="">
      <div class="tabs"><a class="${up ? 'on' : ''}" href="#/auth/up${g ? '/' + g : ''}">${esc(t('signup'))}</a><a class="${up ? '' : 'on'}" href="#/auth/in">${esc(t('haveAcc'))}</a></div>
      <form id="authForm" novalidate>
        ${up ? `<label>${esc(t('childName'))}<input name="name" autocomplete="off" maxlength="40" required></label>` : ''}
        <label>${esc(t('username'))}<input name="username" dir="ltr" autocapitalize="none" autocomplete="username" maxlength="20" required>${up ? `<small>${esc(t('usernameHint'))}</small>` : ''}</label>
        ${up ? `<label>${esc(t('email'))}<input name="email" type="email" dir="ltr" autocomplete="email" required></label>` : ''}
        <label>${esc(t('pin'))}<input class="pin" name="pin" type="password" dir="ltr" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="${up ? 'new-password' : 'current-password'}" placeholder="••••" required>${up ? `<small>${esc(t('pinHint'))}</small>` : ''}</label>
        ${up ? `<div class="row2"><fieldset><legend>${esc(t('iam'))}</legend><div class="seg"><label><input type="radio" name="gender" value="boy" checked><span>👦 ${esc(t('boy'))}</span></label><label><input type="radio" name="gender" value="girl"><span>👧 ${esc(t('girl'))}</span></label></div></fieldset>
          <label>${esc(t('age'))}<input name="age" type="number" inputmode="numeric" min="6" max="16" required></label></div>
          <fieldset><legend>${esc(t('grade'))}</legend><div class="seg"><label><input type="radio" name="grade" value="4" ${g !== 6 ? 'checked' : ''}><span>${esc(t('g4'))}</span></label><label><input type="radio" name="grade" value="6" ${g === 6 ? 'checked' : ''}><span>${esc(t('g6'))}</span></label></div></fieldset>` : ''}
        <p class="err" role="alert">${esc(authErr)}</p>
        <button class="btn big full" type="submit">${esc(up ? t('create') : t('enter'))}</button>
        <p class="note">${esc(t('deviceNote'))}<br>${esc(t('after'))}</p>
      </form></div></main>`;
  }
  async function onAuth(form) {
    const fd = new FormData(form), username = String(fd.get('username') || '').trim().toLowerCase(), email = String(fd.get('email') || '').trim().toLowerCase(), pin = String(fd.get('pin') || '').trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
    const btn = form.querySelector('button[type=submit]'), label = btn.textContent, busy = on => { btn.disabled = on; btn.textContent = on ? t('wait') : label; };
    const enter = () => { mem.current = username; save(); pushSoon(); location.hash = '#/subjects'; };
    authErr = '';
    if (authTab === 'in') {
      if (!/^\d{4}$/.test(pin)) authErr = t('ePin');
      else {
        busy(true); let r = await api('signin', { username, pin }); const lp = mem.profiles[username];
        if (r && r.error === 'notfound' && lp && !lp.synced && (!lp.pin || lp.pin === pin)) { await api('migrate', { profile: lp, pin }); r = await api('signin', { username, pin }); }
        busy(false);
        if (r === null) { if (!lp || (lp.pin && lp.pin !== pin)) authErr = t('eNo'); else { if (!lp.pin) lp.pin = pin; return enter(); } }   // offline: this device's copy
        else if (r.ok) { adopt(username, r.profile, pin); return enter(); }
        else { if (r.error === 'notfound' && lp && lp.synced) { delete mem.profiles[username]; save(); } authErr = r.error === 'locked' ? t('eLock') : t('eNo'); }
      }
    } else {
      const name = String(fd.get('name') || '').trim(), age = parseInt(fd.get('age'), 10);
      if (!name) authErr = t('eName'); else if (!/^[a-z0-9_]{3,20}$/.test(username)) authErr = t('eUser');
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) authErr = t('eEmail'); else if (!(age >= 6 && age <= 16)) authErr = t('eAge'); else if (!/^\d{4}$/.test(pin)) authErr = t('ePin');
      else {
        const prof = { name, username, email, pin, gender: fd.get('gender') === 'girl' ? 'girl' : 'boy', age, grade: fd.get('grade') === '6' ? 6 : 4, done: {}, attempts: [] };
        busy(true); const r = await api('signup', { profile: prof, pin }); busy(false);
        if (r === null) { if (mem.profiles[username]) authErr = t('eTaken'); else { mem.profiles[username] = prof; return enter(); } }
        else if (r.ok) { prof.synced = true; mem.profiles[username] = prof; return enter(); }
        else authErr = r.error === 'taken' ? t('eTaken') : t('eUser');
      }
    }
    const e = $('.err'); if (e) e.textContent = authErr;
  }

  /* ── student pages (English) ── */
  function vSubjects() {
    const p = me(), S = DATA[p.grade].subjects;
    return header() + `<main><div class="hello"><div><p class="eyebrow">${esc(DATA[p.grade].label)} <button class="link" data-act="switch">switch grade</button></p><h1>Hi ${esc(p.name.split(' ')[0])}! ${p.gender === 'girl' ? '👧' : '👦'}</h1><p class="lead">Pick a subject and let’s climb today’s peak. 🏔️</p></div></div>
      <h2>Your subjects</h2><div class="list">
      ${Object.keys(S).map(id => { const c = S[id], done = c.lessons.filter(l => p.done[p.grade + ':' + l.id]).length, last = p.attempts.filter(a => a.grade === p.grade && (a.subj || 'math') === id).slice(-1)[0]; return `<a class="card subject" href="#/subject/${id}"><span class="sicon">${c.icon}</span><div class="grow"><h3>${c.title}</h3><p>${c.lessons.length} lessons · ${c.exam.length} exam questions</p>
        <div class="meter"><i style="width:${Math.round(done / c.lessons.length * 100)}%"></i></div><small>${done} of ${c.lessons.length} lessons finished${last ? ` · last exam ${last.score}/${last.total}` : ''}</small></div><span class="go">›</span></a>`; }).join('')}</div></main>`;
  }
  function vSubject() {
    const p = me(), c = course();
    return header() + `<main>${crumb([['Subjects', '#/subjects'], [c.title]])}<h1>${c.title}</h1><p class="lead">${esc(DATA[p.grade].label)} · ${esc(c.examTitle)}</p>
      <div class="grid2 gates"><!-- learn → study the solved questions → exam -->
        <a class="card gate learn" href="#/lessons"><span class="gicon">📖</span><h2>Lessons &amp; Practice</h2><p>Learn each idea with pictures and audio, then practise with instant feedback.</p><span class="btn">Start learning</span></a>
        <a class="card gate solve" href="#/solved"><span class="gicon">🧮</span><h2>Questions &amp; Solutions</h2><p>Every one of the ${c.exam.length} revision questions, solved step by step with audio.${seenCount(p) ? ` <b>${seenCount(p)} of ${c.exam.length} studied.</b>` : ''}</p><span class="btn">${seenCount(p) ? 'Continue studying' : 'Study the solutions'}</span></a>
        <a class="card gate test" href="#/exam"><span class="gicon">📝</span><h2>Exam</h2><p>The same ${c.exam.length} questions as a test, with no help. Get a full report with the answer key.</p><span class="btn alt">Take the exam</span></a>
      </div></main>`;
  }
  function vLessons() {
    const p = me(), c = course();
    return header() + `<main>${crumb([['Subjects', '#/subjects'], [c.title, '#/subject'], ['Lessons']])}<h1>Lessons &amp; Practice</h1>
      <div class="list">${c.lessons.map((l, i) => { const d = p.done[p.grade + ':' + l.id]; return `<a class="card lesson" href="#/lesson/${l.id}"><span class="licon">${l.icon}</span><div class="grow"><small>Lesson ${i + 1}</small><h3>${l.title}</h3><p>${l.intro}</p></div>${d ? `<span class="badge ok">★ ${d.best}/${d.total}</span>` : '<span class="go">›</span>'}</a>`; }).join('')}</div></main>`;
  }
  function vLesson(id) {
    const c = course(), l = c.lessons.find(x => x.id === id); if (!l) return vLessons();
    return header() + `<main class="read">${crumb([[c.title, '#/subject'], ['Lessons', '#/lessons'], [l.title]])}
      <div class="lhead"><span class="licon big">${l.icon}</span><div><h1>${l.title}</h1><p class="lead">${l.intro}</p></div></div>
      <div class="cta" style="margin-top:0"><button class="btn ghost" data-act="listen" data-id="${l.id}">🔊 Listen to the lesson</button><a class="btn ghost" href="#/settings" title="Voice settings">🎚 Voice</a></div>
      ${l.blocks.map(b => b.v ? viz(b.v) : b.tip ? `<div class="tip"><b>💡 Remember</b><p>${b.tip}</p></div>` : `<div class="card block"><h3>${b.h}</h3><p>${b.p}</p></div>`).join('')}
      <div class="cta center"><button class="btn big" data-act="practice" data-id="${l.id}">Practise now — 6 questions</button></div></main>`;
  }

  /* questions & solutions: every exam question with a detailed worked solution */
  const seenKey = p => subjId() === 'math' ? p.grade : p.grade + ':' + subjId();
  const seenList = p => (p.seen && p.seen[seenKey(p)]) || [];
  const seenCount = p => seenList(p).filter(Boolean).length;
  const keyAns = q => q.t === 'inp' ? q.fields.map(fl => fl.a[0]) : q.a;
  const qPlain = q => plain(q.q || `Compare ${q.l} and ${q.r}`);
  function solHTML(q, short) {
    const s = q.sol; if (!s) return `<p class="why">💡 ${q.ex}</p>`;
    return `<div class="sol">${short ? '' : `<div class="ask"><b>🔎 What is the question asking?</b><p>${s.ask}</p></div>`}${short ? '' : '<b class="solh">🪜 Step-by-step solution</b>'}<ol class="steps">${s.steps.map(x => `<li><span>${x}</span></li>`).join('')}</ol>${s.v ? viz(s.v) : ''}${short ? '' : `<p class="ans">✅ Answer: <strong>${correctHTML(q)}</strong></p>`}</div>`;
  }
  function vSolved(n) {
    const p = me(), c = course(), qs = c.exam, N = qs.length, seen = seenList(p);
    let i = parseInt(n, 10); if (!(i >= 1 && i <= N)) { const firstNew = qs.findIndex((_, k) => !seen[k]); i = (firstNew < 0 ? 0 : firstNew) + 1; }
    const q = qs[i - 1], l = c.lessons.find(x => x.id === q.k), tip = l && (l.blocks.find(b => b.tip) || {}).tip;
    if (!seen[i - 1]) { p.seen = p.seen || {}; (p.seen[seenKey(p)] = p.seen[seenKey(p)] || [])[i - 1] = 1; save(); }
    const count = seenCount(p);
    return header() + `<main class="read">${crumb([['Subjects', '#/subjects'], [c.title, '#/subject'], ['Questions & Solutions']])}
      <div class="ehead"><b>Questions &amp; Solutions</b><span>${count} of ${N} studied</span></div><div class="prog"><i style="width:${count / N * 100}%"></i></div>
      <div class="card qcard"><p class="qno">Question ${i} <span>of ${N}</span>${l ? `<a class="topic" href="#/lesson/${l.id}">${l.icon} ${l.title}</a>` : ''}</p>${qBody(q, keyAns(q), true)}</div>
      <div class="cta" style="margin-top:12px"><button class="btn ghost" data-act="listen" data-sol="${i - 1}">🔊 Listen to the solution</button><a class="btn ghost" href="#/settings" title="Voice settings">🎚 Voice</a></div>
      <div class="card solcard">${solHTML(q)}</div>
      ${tip ? `<div class="tip"><b>💡 Remember</b><p>${tip}</p></div>` : ''}
      <div class="enav"><a class="btn ghost ${i === 1 ? 'off' : ''}" href="#/solved/${Math.max(1, i - 1)}">‹ Back</a>${i < N ? `<a class="btn" href="#/solved/${i + 1}">Next question ›</a>` : `<a class="btn alt" href="#/exam">Now take the exam 📝</a>`}</div>
      <details class="map"><summary>All questions</summary><div class="dots">${qs.map((x, k) => `<a class="${k === i - 1 ? 'cur' : ''} ${seenList(p)[k] ? 'ans' : ''}" href="#/solved/${k + 1}">${k + 1}</a>`).join('')}</div>
      <a class="btn alt" href="#/exam">Take the exam 📝</a></details></main>`;
  }

  function vSettings() {
    const p = me(), vp = voicePrefs(), has = 'speechSynthesis' in window, list = accentVoices(vp.accent), cur = pickVoice(vp);
    const seg = (key, opts) => `<div class="seg">${opts.map(([v, l]) => `<label><input type="radio" name="${key}" value="${v}" data-vset="${key}" ${vp[key] === v ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div>`;
    return header() + `<main class="read">${crumb([['Subjects', '#/subjects'], ['Voice settings']])}<h1>🎚 Voice settings</h1><p class="lead">Choose how your lessons sound, ${esc(p.name.split(' ')[0])}. Your choice is saved to your account.</p>
      <div class="card vset"><fieldset><legend>Voice type</legend>${seg('mode', [['natural', '🎙 Natural voice'], ['device', '📱 Device voice']])}</fieldset>
        <fieldset><legend>Speed</legend>${seg('rate', [['slow', '🐢 Slower'], ['normal', 'Natural'], ['fast', '🐇 Faster']])}</fieldset>
        <button class="btn big full" data-act="vtest">▶ Test the voice</button>
        <p class="note">${vp.mode === 'device' ? 'The device voice is made by your phone, tablet or computer.' : 'The natural voice is a recording of each lesson. Where a recording is not ready yet, your device voice reads instead.'}</p></div>
      ${has ? `<div class="card vset" style="margin-top:12px"><h3 style="margin-top:0">Device voice options</h3>
        <fieldset><legend>Accent</legend><div class="seg wrap">${ACCENTS.map(([v, l]) => `<label><input type="radio" name="accent" value="${v}" data-vset="accent" ${vp.accent === v ? 'checked' : ''}><span>${l}${accentVoices(v).length ? '' : ' <small>(not on this device)</small>'}</span></label>`).join('')}</div></fieldset>
        <label>Voice<select data-vset="name"><option value="">Best available${cur ? ' — ' + esc(cur.name) : ''}</option>${list.map(v => `<option value="${esc(v.name)}" ${vp.name === v.name ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select>
          <small>${list.length ? list.length + ' voice' + (list.length > 1 ? 's' : '') + ' with this accent on this device.' : 'This device has no voice with this accent, so the closest English voice is used.'}</small></label>
        <p class="note">These two choices are used by the device voice, and for French words you tap. The list can be different on each device.</p></div>`
      : ''}</main>`;
  }

  function qBody(q, ans, locked) {
    let h = `<div class="qtext">${q.q || 'Compare using &lt;, &gt; or =.'}</div>${viz(q.v)}`;
    if (q.t === 'mcq') h += `<div class="opts">${q.opts.map((o, i) => `<button class="opt ${ans === i ? 'sel' : ''} ${locked ? (i === q.a ? 'good' : ans === i ? 'bad' : '') : ''}" data-act="pick" data-i="${i}" ${locked ? 'disabled' : ''}><b>${'ABCD'[i]}</b><span>${o}</span></button>`).join('')}</div>`;
    else if (q.t === 'cmp') h += `<div class="cmp"><span class="side">${esc(q.l)}</span><div class="signs">${['<', '=', '>'].map(s => `<button class="sign ${ans === s ? 'sel' : ''} ${locked ? (s === q.a ? 'good' : ans === s ? 'bad' : '') : ''}" data-act="sign" data-s="${esc(s)}" ${locked ? 'disabled' : ''}>${esc(s)}</button>`).join('')}</div><span class="side">${esc(q.r)}</span></div>`;
    else h += `<div class="fields ${q.fields.some(f => f.wide) ? 'wide' : q.fields.some(f => f.pre && f.pre.length > 1 && !f.tiny) ? 'stack' : ''}">${q.fields.map((fl, i) => { const numeric = fl.a.every(x => /^[\d.]+$/.test(x)); const v = (ans || [])[i] || ''; const ok = locked && fl.a.some(x => same(x, v)); return `<label class="fld ${fl.tiny ? 'tiny' : ''}">${fl.pre ? `<em>${esc(fl.pre)}</em>` : ''}<input data-f="${i}" ${numeric ? '' : 'autocorrect="off" spellcheck="false" lang="fr"'} value="${esc(v)}" inputmode="${numeric ? 'decimal' : 'text'}" autocomplete="off" autocapitalize="none" placeholder="?" ${locked ? 'disabled class="' + (ok ? 'good' : 'bad') + '"' : ''}>${fl.post ? `<em>${esc(fl.post)}</em>` : ''}</label>`; }).join('')}</div>`;
    return h;
  }

  /* practice */
  function startPractice(id) {
    const p = me(), c = course(), l = c.lessons.find(x => x.id === id); const qs = [], seen = {};
    let guard = 0; while (qs.length < 6 && guard++ < 60) { const q = l.gen(); const key = q.q + (q.l || '') + JSON.stringify(q.v || ''); if (!seen[key]) { seen[key] = 1; qs.push(q); } }
    run = { mode: 'practice', lesson: l, grade: p.grade, qs, i: 0, answers: [], locked: false, score: 0, done: false };
    location.hash = '#/practice';
  }
  function vPractice() {
    if (!run || run.mode !== 'practice') return vLessons();
    const l = run.lesson, c = course();
    if (run.done) {
      const pc = run.score / run.qs.length, stars = pc === 1 ? 3 : pc >= 0.66 ? 2 : pc > 0 ? 1 : 0;
      return header() + `<main class="read center"><div class="card result"><div class="stars">${'★'.repeat(stars)}<span>${'★'.repeat(3 - stars)}</span></div><h1>${run.score} / ${run.qs.length}</h1>
        <p class="lead">${pc === 1 ? 'Perfect! You reached the peak! 🏔️' : pc >= 0.66 ? 'Well done! You are almost at the top.' : 'Good effort. Read the lesson again and have another go — you can do it!'}</p>
        <div class="cta"><button class="btn" data-act="practice" data-id="${l.id}">Practise again</button><a class="btn ghost" href="#/lessons">All lessons</a><a class="btn ghost" href="${mailPractice()}">✉️ Email report</a></div></div></main>`;
    }
    const q = run.qs[run.i], ans = run.answers[run.i], ok = run.locked && isRight(q, ans);
    return header() + `<main class="read">${crumb([[c.title, '#/subject'], [l.title, '#/lesson/' + l.id], ['Practice']])}
      <div class="prog"><i style="width:${(run.i + (run.locked ? 1 : 0)) / run.qs.length * 100}%"></i></div><p class="muted">Question ${run.i + 1} of ${run.qs.length}</p>
      <div class="card qcard">${qBody(q, ans, run.locked)}
        ${run.locked ? `<div class="fb ${ok ? 'good' : 'bad'}"><b>${ok ? pickOne(CHEERS) : pickOne(NUDGE)}</b>${ok ? '' : `<p>Correct answer: <strong>${correctHTML(q)}</strong></p>`}<p>${q.ex}</p></div>
          <button class="btn big full" data-act="pnext">${run.i + 1 < run.qs.length ? 'Next question ›' : 'See my result'}</button>`
        : q.t === 'inp' ? `<button class="btn big full" data-act="pcheck">Check my answer</button>` : ''}
      </div></main>`;
  }
  function lockPractice() {
    const q = run.qs[run.i]; if (!answered(q, run.answers[run.i])) { toast('Write your answer first.'); return; }
    run.locked = true; if (isRight(q, run.answers[run.i])) run.score++; render(true);
  }
  function nextPractice() {
    if (run.i + 1 < run.qs.length) { run.i++; run.locked = false; }
    else { run.done = true; const p = me(), k = run.grade + ':' + run.lesson.id, prev = p.done[k]; p.done[k] = { best: Math.max(run.score, prev ? prev.best : 0), total: run.qs.length, last: run.score, date: Date.now() }; save(); pushSoon(); }
    render();
  }
  function mailPractice() {
    const p = me(), body = `Asir Peaks Academy — Practice report\n\nStudent: ${p.name} (${DATA[run.grade].label})\nSubject: ${course().title}\nLesson: ${run.lesson.title}\nScore: ${run.score} / ${run.qs.length}\nDate: ${new Date().toLocaleString('en-GB')}\n\n` + run.qs.map((q, i) => `${i + 1}. ${isRight(q, run.answers[i]) ? '✓' : '✗'} ${plain(q.q || q.l + ' ? ' + q.r)} → ${plain(correctHTML(q))}`).join('\n');
    return `mailto:${encodeURIComponent(p.email)}?subject=${encodeURIComponent('Practice report — ' + p.name + ' — ' + run.lesson.title)}&body=${encodeURIComponent(body)}`;
  }

  /* exam */
  function vExam() {
    const p = me(), c = course();
    if (!run || run.mode !== 'exam' || run.grade !== p.grade || run.subj !== subjId()) {
      return header() + `<main class="read center">${crumb([['Subjects', '#/subjects'], [c.title, '#/subject'], ['Exam']])}<div class="card result"><span class="gicon">📝</span><h1>${esc(c.examTitle)}</h1><p class="lead">${esc(DATA[p.grade].label)} · ${c.title} · ${c.exam.length} questions</p>
        <ul class="rules"><li>These are the same questions you studied in <b>Questions &amp; Solutions</b> — now without help.</li><li>Take your time — there is no timer to beat.</li><li>You can go back and change any answer.</li><li>When you finish, you get a report that explains every mistake step by step.</li></ul>
        <div class="cta"><button class="btn big" data-act="estart">Start the ${c.sections ? 'full ' : ''}exam</button><a class="btn ghost" href="#/solved">🧮 Study the solutions first</a></div></div>
        ${c.sections ? `<h2 style="text-align:start">Or take one part at a time</h2><div class="list" style="text-align:start">${c.sections.map((x, i) => `<button class="card lesson secbtn" data-act="estart" data-sec="${i}"><span class="licon">${x.icon}</span><div class="grow"><h3>${x.title}</h3><p>${x.to - x.from} questions</p></div><span class="go">›</span></button>`).join('')}</div>` : ''}</main>`;
    }
    const q = run.qs[run.i], ans = run.answers[run.i], n = run.qs.length, count = run.qs.filter((x, i) => answered(x, run.answers[i])).length;
    return header() + `<main class="read"><div class="ehead"><b>${esc(run.sec != null ? c.sections[run.sec].title : c.examTitle)}</b><span>${count} of ${n} answered</span></div>
      <div class="prog"><i style="width:${count / n * 100}%"></i></div>
      <div class="card qcard"><p class="qno">Question ${run.i + 1} <span>of ${n}</span></p>${qBody(q, ans, false)}</div>
      <div class="enav"><button class="btn ghost" data-act="eprev" ${run.i === 0 ? 'disabled' : ''}>‹ Back</button>${run.i + 1 < n ? `<button class="btn" data-act="enext">Next ›</button>` : `<button class="btn alt" data-act="efinish">Finish exam ✓</button>`}</div>
      <details class="map"><summary>Question map</summary><div class="dots">${run.qs.map((x, i) => `<button class="${i === run.i ? 'cur' : ''} ${answered(x, run.answers[i]) ? 'ans' : ''}" data-act="ejump" data-i="${i}">${i + 1}</button>`).join('')}</div>
      <button class="btn alt" data-act="efinish">Finish exam ✓</button></details></main>`;
  }
  function finishExam() {
    const n = run.qs.length, left = run.qs.filter((x, i) => !answered(x, run.answers[i])).length;
    if (left && !confirm(`You still have ${left} unanswered question${left > 1 ? 's' : ''}. Finish anyway?`)) return;
    const p = me(), score = run.qs.filter((q, i) => isRight(q, run.answers[i])).length, id = 'a' + Date.now();
    const full = []; run.qs.forEach((x, i) => { full[(run.off || 0) + i] = run.answers[i] === undefined ? null : run.answers[i]; }); for (let i = 0; i < full.length; i++) if (full[i] === undefined) full[i] = null;
    p.attempts.push({ id, date: Date.now(), grade: run.grade, subj: run.subj || 'math', range: run.sec != null ? [run.off, run.off + n] : undefined, score, total: n, secs: Math.round((Date.now() - run.t0) / 1000), answers: full });
    if (p.attempts.length > 20) p.attempts = p.attempts.slice(-20);
    save(); pushSoon(); run = null; location.hash = '#/report/' + id;
  }
  const attIdx = (at, c) => { const a = at.range ? at.range[0] : 0, b = at.range ? Math.min(at.range[1], c.exam.length) : c.exam.length, r = []; for (let i = a; i < b; i++) r.push(i); return r; };
  function vReport(id, prof) {
    const p = prof || me(), at = p && p.attempts.find(a => a.id === id); if (!at) return prof ? vAdmin() : vReports();
    if (!prof && at.grade === p.grade && (at.subj || 'math') !== subjId()) { p.subj = at.subj || 'math'; save(); }
    const c = subjOf(at.grade, at.subj), qs = c.exam, pc = Math.round(at.score / at.total * 100), IDX = attIdx(at, c), part = at.range && c.sections ? c.sections.find(x => x.from === at.range[0]) : null;
    const topics = c.lessons.map(l => { const idx = IDX.filter(i => qs[i].k === l.id); return { l, n: idx.length, ok: idx.filter(i => isRight(qs[i], at.answers[i])).length }; }).filter(x => x.n);
    const wrong = IDX.filter(i => !isRight(qs[i], at.answers[i]));
    const msg = pc >= 90 ? 'Outstanding! You are standing on the peak! 🏔️' : pc >= 75 ? 'Great work! Just a few steps from the top.' : pc >= 50 ? 'Good effort! Review the lessons below and try again.' : 'Every climber starts somewhere. Study the lessons below and you will go higher!';
    const item = (i, showGiven) => { const q = qs[i], ok = isRight(q, at.answers[i]); return `<div class="rev ${ok ? 'ok' : 'no'}"><p class="qno">${ok ? '✓' : '✗'} Question ${i + 1}</p><div class="qtext">${q.q || `Compare: ${esc(q.l)} ◯ ${esc(q.r)}`}</div>${viz(q.v)}${showGiven ? `<p>Your answer: <span class="given">${givenHTML(q, at.answers[i])}</span></p>` : ''}<p>Correct answer: <strong>${correctHTML(q)}</strong></p><p class="why">💡 ${q.ex}</p>${q.sol ? `<details class="more" ${ok ? '' : 'open'}><summary>Step-by-step solution</summary>${solHTML(q, true)}</details>` : ''}</div>`; };
    return header(!!prof) + `<main class="read report">${prof ? crumb([[L('مسؤول النظام', 'System admin'), '#/admin'], [esc(p.name)]]) : crumb([['Subjects', '#/subjects'], ['My reports', '#/reports'], ['Exam report']])}
      <div class="card result"><div class="ring" style="--p:${pc}"><b>${pc}%</b></div><h1>${at.score} / ${at.total}</h1><p class="lead">${msg}</p>
        <p class="muted">${esc(p.name)} · ${esc(DATA[at.grade].label)} · ${c.title} — ${esc(c.examTitle)}${part ? ' · ' + esc(part.title) : ''}<br>${new Date(at.date).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })} · ${Math.max(1, Math.round(at.secs / 60))} min</p>
        <div class="cta noprint"><a class="btn" href="${mailReport(at, c, topics, wrong, p)}">✉️ Email report to parent</a><button class="btn ghost" data-act="print">🖨 Print / save PDF</button>${prof ? '' : '<a class="btn ghost" href="#/exam">Try again</a>'}</div></div>
      <h2>How you did in each topic</h2><div class="card">${topics.map(x => `<div class="trow"><span>${x.l.icon} ${x.l.title}</span><div class="meter ${x.ok / x.n < 0.6 ? 'low' : ''}"><i style="width:${x.ok / x.n * 100}%"></i></div><b>${x.ok}/${x.n}</b>${x.ok < x.n ? (prof ? '<em></em>' : `<a class="noprint" href="#/lesson/${x.l.id}">Review</a>`) : '<em>★</em>'}</div>`).join('')}</div>
      <h2>${wrong.length ? `Let’s fix ${wrong.length} mistake${wrong.length > 1 ? 's' : ''}` : 'No mistakes — amazing! 🎉'}</h2>${wrong.map(i => item(i, true)).join('')}
      <details class="key"><summary>Full answer key (${at.total} questions)</summary>${IDX.map(i => item(i, false)).join('')}</details></main>`;
  }
  function mailReport(at, c, topics, wrong, p) {
    p = p || me(); let body = `Asir Peaks Academy — Exam report\n\nStudent: ${p.name} (${DATA[at.grade].label})\nExam: ${c.title} — ${c.examTitle}\nScore: ${at.score} / ${at.total} (${Math.round(at.score / at.total * 100)}%)\nDate: ${new Date(at.date).toLocaleString('en-GB')}\n\nBy topic:\n` + topics.map(x => `- ${x.l.title}: ${x.ok}/${x.n}`).join('\n') + `\n\nAnswer key (✗ = needs review):\n`;
    const lines = attIdx(at, c).map(i => `${i + 1}${wrong.includes(i) ? ' ✗' : ''}: ${plain(correctHTML(c.exam[i])).replace(/\s+/g, ' ')}`);
    for (const l of lines) { if (encodeURIComponent(body + l).length > 1750) { body += '…(open the platform for the full key)'; break; } body += l + '\n'; }
    return `mailto:${encodeURIComponent(p.email)}?subject=${encodeURIComponent('Exam report — ' + p.name + ' — ' + at.score + '/' + at.total)}&body=${encodeURIComponent(body)}`;
  }
  function vReports() {
    const p = me(), list = p.attempts.slice().reverse();
    return header() + `<main class="read">${crumb([['Subjects', '#/subjects'], ['My reports']])}<h1>My reports</h1>
      ${list.length ? `<div class="list">${list.map(a => `<a class="card lesson" href="#/report/${a.id}"><span class="licon">${subjOf(a.grade, a.subj).icon}</span><div class="grow"><small>${new Date(a.date).toLocaleDateString('en-GB', { dateStyle: 'medium' })}</small><h3>${esc(DATA[a.grade].label)} · ${subjOf(a.grade, a.subj).title} exam</h3></div><span class="badge ${a.score / a.total >= 0.6 ? 'ok' : ''}">${a.score}/${a.total}</span></a>`).join('')}</div>` : `<div class="card center"><p class="lead">No exam reports yet.</p><a class="btn" href="#/exam">Take your first exam</a></div>`}
      <h2>Lesson practice</h2><div class="card">${[4, 6].map(g => allLessons(g).filter(l => p.done[g + ':' + l.id]).map(l => `<div class="trow"><span>${l.icon} ${l.title} <small>(${DATA[g].label})</small></span><b>best ${p.done[g + ':' + l.id].best}/${p.done[g + ':' + l.id].total}</b></div>`).join('')).join('') || '<p class="muted">Finish a lesson practice to see it here.</p>'}</div></main>`;
  }

  /* ── system admin ── */
  const L = (ar, en) => mem.lang === 'ar' ? ar : en;
  const adm = { key: null, setup: null, users: null, msg: '', err: '', busy: false };
  async function admLoad() {
    if (adm.setup === null) { const r = await api('admin.status'); adm.setup = r && r.ok ? r.setup : 'off'; }
    if (adm.key && adm.setup === true) { const r = await api('admin.list', { key: adm.key }); if (r && r.ok) adm.users = r.users; else { adm.key = null; adm.users = null; adm.err = L('كلمة مرور المسؤول غير صحيحة.', 'Wrong admin password.'); } }
    adm.busy = false; if (location.hash.indexOf('#/admin') === 0) render(true);
  }
  const fmtD = d => d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
  function vAdmin() {
    const wrap = inner => header(true) + `<main class="pub narrow admin"><a class="backlink" href="#/">‹ ${esc(t('back'))}</a><h1>🛠 ${L('مسؤول النظام', 'System admin')}</h1>${inner}</main>`;
    if (adm.setup === null) { if (!adm.busy) { adm.busy = true; admLoad(); } return wrap(`<p class="lead">${esc(t('wait'))}</p>`); }
    if (adm.setup === 'off') return wrap(`<div class="card"><p class="lead">${L('خادم المنصة غير متاح حالياً. حاول بعد قليل.', 'The platform server is not available right now. Try again shortly.')}</p></div>`);
    const err = `<p class="err" role="alert">${esc(adm.err)}</p>`;
    if (adm.setup === false) return wrap(`<div class="card auth"><h2 style="margin-top:0">${L('إنشاء كلمة مرور المسؤول', 'Create the admin password')}</h2><p class="muted">${L('تُنشأ مرة واحدة فقط. اختر كلمة مرور قوية (6 خانات على الأقل) واحفظها.', 'This is done once. Choose a strong password (at least 6 characters) and keep it safe.')}</p>
      <form data-admin="setup"><label>${L('كلمة المرور', 'Password')}<input name="key" type="password" dir="ltr" minlength="6" maxlength="64" autocomplete="new-password" required></label><label>${L('تأكيد كلمة المرور', 'Confirm password')}<input name="key2" type="password" dir="ltr" autocomplete="new-password" required></label>${err}<button class="btn big full" type="submit">${L('حفظ', 'Save')}</button></form></div>`);
    if (!adm.key || !adm.users) { if (adm.key && !adm.busy) { adm.busy = true; admLoad(); } return wrap(`<div class="card auth"><form data-admin="login"><label>${L('كلمة مرور المسؤول', 'Admin password')}<input name="key" type="password" dir="ltr" autocomplete="current-password" required></label>${err}<button class="btn big full" type="submit">${adm.key ? esc(t('wait')) : L('دخول', 'Sign in')}</button></form></div>`); }
    const tot = g => allLessons(g).length, U = adm.users;
    const fields = (u) => `<label>${L('الاسم', 'Name')}<input name="name" value="${esc(u.name || '')}" maxlength="40" required></label>
      ${u.username ? '' : `<label>${L('اسم المستخدم', 'Username')}<input name="username" dir="ltr" autocapitalize="none" maxlength="20" required></label>`}
      <label>${L('بريد وليّ الأمر', "Parent's email")}<input name="email" type="email" dir="ltr" value="${esc(u.email || '')}" required></label>
      <div class="row2"><fieldset><legend>${L('الجنس', 'Gender')}</legend><div class="seg"><label><input type="radio" name="gender" value="boy" ${u.gender !== 'girl' ? 'checked' : ''}><span>👦</span></label><label><input type="radio" name="gender" value="girl" ${u.gender === 'girl' ? 'checked' : ''}><span>👧</span></label></div></fieldset><label>${L('العمر', 'Age')}<input name="age" type="number" min="6" max="16" value="${esc(u.age || '')}" required></label></div>
      <fieldset><legend>${L('الصف', 'Grade')}</legend><div class="seg"><label><input type="radio" name="grade" value="4" ${u.grade !== 6 ? 'checked' : ''}><span>Grade 4</span></label><label><input type="radio" name="grade" value="6" ${u.grade === 6 ? 'checked' : ''}><span>Grade 6</span></label></div></fieldset>`;
    const pinF = `<label>${L('باسكود جديد (4 أرقام)', 'New passcode (4 digits)')}<input class="pin" name="pin" type="password" dir="ltr" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" required></label>`;
    return wrap(`<p class="lead">${U.length} ${L('حساب طالب', 'student accounts')} · ${L('الصف الرابع', 'Grade 4')}: ${U.filter(u => u.grade === 4).length} · ${L('الصف السادس', 'Grade 6')}: ${U.filter(u => u.grade === 6).length}</p>
      ${adm.msg ? `<div class="fb good"><b>✓ ${esc(adm.msg)}</b></div>` : ''}${adm.err ? `<div class="fb bad"><b>${esc(adm.err)}</b></div>` : ''}
      <div class="cta"><button class="btn ghost" data-act="admrefresh">↻ ${L('تحديث', 'Refresh')}</button><button class="btn ghost" data-act="admlock">🔒 ${L('خروج المسؤول', 'Lock')}</button></div>
      <details class="card adm"><summary>➕ ${L('إضافة طالب', 'Add a student')}</summary><form data-admin="create">${fields({})}${pinF.replace(L('باسكود جديد (4 أرقام)', 'New passcode (4 digits)'), L('الباسكود (4 أرقام)', 'Passcode (4 digits)'))}<button class="btn full" type="submit">${L('إنشاء الحساب', 'Create account')}</button></form></details>
      <h2>${L('الطلاب', 'Students')}</h2>
      ${U.map(u => { const d = Object.keys(u.done).filter(k => k.indexOf(u.grade + ':') === 0).length, last = u.attempts.slice(-1)[0]; return `<div class="card adm-user"><div class="au-head"><span class="licon">${u.gender === 'girl' ? '👧' : '👦'}</span><div class="grow"><h3>${esc(u.name)} <small dir="ltr">@${esc(u.username)}</small></h3><p dir="ltr" class="muted">${esc(u.email)}</p></div><span class="badge">G${u.grade}</span></div>
        <p class="au-meta">${L('العمر', 'Age')} ${u.age} · ${L('الدروس', 'Lessons')} ${d}/${tot(u.grade)} · ${L('الاختبارات', 'Exams')} ${u.attempts.length}${last ? ` (${L('آخرها', 'last')} ${last.score}/${last.total})` : ''} · ${L('آخر نشاط', 'Last active')} ${fmtD(u.updated)}${u.locked ? ' · 🔒 ' + L('مقفل مؤقتاً', 'locked') : ''}${u.hasPin ? '' : ' · ⚠️ ' + L('بلا باسكود', 'no passcode')}</p>
        <details><summary>🔑 ${L('إعادة ضبط الباسكود', 'Reset passcode')}</summary><form data-admin="reset" data-u="${esc(u.username)}">${pinF}<button class="btn full" type="submit">${L('حفظ الباسكود الجديد', 'Save new passcode')}</button></form></details>
        <details><summary>✏️ ${L('تعديل البيانات والصف', 'Edit details & grade')}</summary><form data-admin="update" data-u="${esc(u.username)}">${fields(u)}<button class="btn full" type="submit">${L('حفظ التعديلات', 'Save changes')}</button></form></details>
        <details><summary>📊 ${L('التقارير والتقدّم', 'Reports & progress')}</summary>${u.attempts.length ? u.attempts.slice().reverse().map(a => `<div class="trow"><span>${fmtD(a.date)} · G${a.grade} ${subjOf(a.grade, a.subj).title}</span><b>${a.score}/${a.total}</b><a href="#/admin/report/${esc(u.username)}/${esc(a.id)}">${L('فتح', 'Open')}</a></div>`).join('') : `<p class="muted">${L('لا توجد اختبارات بعد.', 'No exams yet.')}</p>`}
          ${[4, 6].map(g => allLessons(g).filter(l => u.done[g + ':' + l.id]).map(l => `<div class="trow"><span>${l.icon} ${l.title} <small>(G${g})</small></span><b>${u.done[g + ':' + l.id].best}/${u.done[g + ':' + l.id].total}</b><em></em></div>`).join('')).join('')}</details>
        <button class="link danger" data-act="admdelete" data-u="${esc(u.username)}">🗑 ${L('حذف الحساب', 'Delete account')}</button></div>`; }).join('') || `<p class="muted">${L('لا توجد حسابات بعد.', 'No accounts yet.')}</p>`}
      <details class="card adm"><summary>🔐 ${L('تغيير كلمة مرور المسؤول', 'Change the admin password')}</summary><form data-admin="changekey"><label>${L('كلمة المرور الجديدة', 'New password')}<input name="newKey" type="password" dir="ltr" minlength="6" maxlength="64" autocomplete="new-password" required></label><button class="btn full" type="submit">${L('حفظ', 'Save')}</button></form></details>`);
  }
  const AERR = { taken: ['اسم المستخدم مستخدم من قبل.', 'This username is already taken.'], pin: ['الباسكود يجب أن يكون 4 أرقام.', 'The passcode must be 4 digits.'], username: ['اسم المستخدم: أحرف إنجليزية وأرقام (3 أو أكثر).', 'Username: English letters and numbers (3 or more).'], email: ['البريد غير صحيح.', 'Invalid email.'], age: ['العمر من 6 إلى 16.', 'Age must be 6 to 16.'], name: ['اكتب الاسم.', 'Enter the name.'], short: ['كلمة المرور 6 خانات على الأقل.', 'Password must be at least 6 characters.'], admin: ['كلمة مرور المسؤول غير صحيحة.', 'Wrong admin password.'], exists: ['كلمة مرور المسؤول منشأة من قبل.', 'The admin password is already set.'] };
  async function onAdmin(form) {
    const kind = form.dataset.admin, fd = new FormData(form), u = form.dataset.u, btn = form.querySelector('button[type=submit]');
    const pin = String(fd.get('pin') || '').trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
    const prof = () => ({ name: fd.get('name'), username: String(fd.get('username') || u || '').trim().toLowerCase(), email: fd.get('email'), gender: fd.get('gender'), age: fd.get('age'), grade: Number(fd.get('grade')) });
    adm.msg = ''; adm.err = ''; btn.disabled = true; let r;
    if (kind === 'setup') { const k = String(fd.get('key') || ''); if (k !== fd.get('key2')) { adm.err = L('كلمتا المرور غير متطابقتين.', 'The two passwords do not match.'); return render(true); } r = await api('admin.setup', { key: k }); if (r && r.ok) { adm.setup = true; adm.key = k; adm.msg = L('تم إنشاء كلمة مرور المسؤول.', 'Admin password created.'); } else if (r && r.error === 'exists') adm.setup = true; }
    else if (kind === 'login') { adm.key = String(fd.get('key') || ''); adm.busy = true; return admLoad(); }
    else if (kind === 'reset') { r = await api('admin.reset', { key: adm.key, username: u, pin }); if (r && r.ok) adm.msg = L('تم ضبط باسكود جديد للحساب @', 'New passcode saved for @') + u; }
    else if (kind === 'update') { r = await api('admin.update', { key: adm.key, username: u, profile: prof() }); if (r && r.ok) adm.msg = L('تم حفظ التعديلات للحساب @', 'Changes saved for @') + u; }
    else if (kind === 'create') { r = await api('admin.create', { key: adm.key, profile: prof(), pin }); if (r && r.ok) adm.msg = L('تم إنشاء الحساب @', 'Account created: @') + r.profile.username; }
    else if (kind === 'changekey') { const k = String(fd.get('newKey') || ''); r = await api('admin.changekey', { key: adm.key, newKey: k }); if (r && r.ok) { adm.key = k; adm.msg = L('تم تغيير كلمة مرور المسؤول.', 'Admin password changed.'); } }
    if (!r) adm.err = L('تعذّر الاتصال بالخادم.', 'Could not reach the server.'); else if (!r.ok) { const m = AERR[r.error]; adm.err = m ? L(m[0], m[1]) : L('تعذّر تنفيذ العملية.', 'The action failed.'); if (r.error === 'admin') adm.key = null; }
    adm.busy = true; admLoad(); window.scrollTo(0, 0);
  }

  /* ── router ── */
  function render(keepScroll) {
    const h = location.hash.replace(/^#\/?/, '').split('/'), p = me(), pubRoutes = ['', 'grades', 'auth', 'admin'];
    let route = h[0] || '';
    if (!p && !pubRoutes.includes(route)) { location.hash = '#/auth/in'; return; }
    if (p && route === 'auth') { location.hash = '#/subjects'; return; }
    const pub = pubRoutes.includes(route), d = document.documentElement;
    d.lang = pub ? mem.lang : 'en'; d.dir = pub && mem.lang === 'ar' ? 'rtl' : 'ltr';
    d.dataset.theme = mem.theme; d.dataset.kid = p && !pub ? p.gender : ''; d.dataset.age = p && !pub ? (p.grade === 4 ? 'young' : 'older') : '';
    if (speaking && location.hash !== speakHash) { speakToken = 0; stopClip(); if ('speechSynthesis' in window) speechSynthesis.cancel(); speaking = false; }
    if (route !== 'auth') authErr = ''; if (route !== 'admin') { adm.msg = ''; adm.err = ''; }
    const V = { '': vHome, grades: vGrades, auth: () => vAuth(h[1], h[2]), subjects: vSubjects, math: () => { p.subj = 'math'; return vSubject(); }, subject: () => { if (h[1] && DATA[p.grade].subjects[h[1]] && p.subj !== h[1]) { p.subj = h[1]; if (run && run.mode === 'exam') run = null; save(); } return vSubject(); }, lessons: vLessons, lesson: () => vLesson(h[1]), solved: () => vSolved(h[1]), practice: vPractice, exam: vExam, report: () => vReport(h[1]), reports: vReports, settings: vSettings, admin: () => h[1] === 'report' && adm.users ? vReport(h[3], adm.users.find(u => u.username === h[2]) || {}) : vAdmin() };
    const y = window.scrollY; app.innerHTML = (V[route] || vHome)(); if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
    const first = $('.qcard input:not([disabled])'); if (first && !keepScroll && window.innerWidth > 700) first.focus();
  }

  /* ── events ── */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) { const f = e.target.closest('b.fr'); if (f && 'speechSynthesis' in window) { if (speaking) { speakToken = 0; stopClip(); if ('speechSynthesis' in window) speechSynthesis.cancel(); speaking = false; syncSpeak(); } speak(f.outerHTML); } return; } const a = b.dataset.act, p = me();
    if (a === 'theme') { mem.theme = mem.theme === 'dark' ? 'light' : 'dark'; save(); render(true); }
    else if (a === 'lang') { mem.lang = mem.lang === 'ar' ? 'en' : 'ar'; save(); render(true); }
    else if (a === 'out') { if (confirm('Sign out?')) { mem.current = null; run = null; save(); location.hash = '#/'; } }
    else if (a === 'switch') { p.grade = p.grade === 4 ? 6 : 4; run = null; save(); pushSoon(true); render(); }
    else if (a === 'listen' && b.dataset.sol != null) { const q = course().exam[+b.dataset.sol], s = q.sol; const txt = ['Question ' + (+b.dataset.sol + 1), q.q || qPlain(q), s.ask].concat(s.steps, ['The answer is ' + (q.t === 'mcq' ? q.opts[q.a] : plain(correctHTML(q)))]).map(x => plainFr(x).replace(/[.:]\s*$/, '')).join('. ') + '.'; playClip('g' + p.grade + '/' + subjId() + '/S-' + (+b.dataset.sol), () => speak(txt)); }
    else if (a === 'listen') { const l = course().lessons.find(x => x.id === b.dataset.id); const txt = [l.title, l.intro].concat(l.blocks.map(x => x.v ? (x.v.kind === 'pics' ? x.v.items.filter(it => it.fr || it.w).map(it => (it.fr ? `<b class="fr">${it.fr}</b>` : it.w) + ', ' + (it.en || '')).join('. ') : x.v.kind === 'text' && x.v.lang === 'en' ? x.v.title + '. ' + x.v.paras.join(' ') : x.v.kind === 'text' ? [x.v.title].concat(x.v.html.split(/(?<=[.!?])\s+/)).map(y => `<b class="fr">${y}</b>`).join(' ') : '') : x.tip ? 'Remember: ' + x.tip : x.h + '. ' + x.p)).filter(Boolean).map(x => plainFr(x).replace(/[.:]\s*$/, '')).join('. ') + '.'; playClip('g' + p.grade + '/' + subjId() + '/L-' + l.id, () => speak(txt)); }
    else if (a === 'practice') startPractice(b.dataset.id), render();
    else if (a === 'print') window.print();
    else if (a === 'vtest') playClip('sample', () => speak('Hello ' + p.name.split(' ')[0] + '! This is how your lessons will sound. 3 × 8 = 24.'));
    else if (a === 'admlock') { adm.key = null; adm.users = null; adm.msg = adm.err = ''; render(); }
    else if (a === 'admrefresh') { adm.msg = adm.err = ''; adm.busy = true; admLoad(); }
    else if (a === 'admdelete') { const u = b.dataset.u; if (confirm(L('حذف الحساب @' + u + ' نهائياً مع كل تقدّمه؟ لا يمكن التراجع.', 'Permanently delete @' + u + ' and all of its progress? This cannot be undone.'))) api('admin.delete', { key: adm.key, username: u }).then(r => { adm.msg = r && r.ok ? L('تم حذف الحساب @', 'Deleted @') + u : ''; adm.err = r && r.ok ? '' : L('تعذّر الحذف.', 'Delete failed.'); adm.busy = true; admLoad(); }); }
    else if (a === 'pick' || a === 'sign') {
      const val = a === 'pick' ? +b.dataset.i : b.dataset.s; run.answers[run.i] = val;
      if (run.mode === 'practice') lockPractice(); else render(true);
    }
    else if (a === 'pcheck') lockPractice();
    else if (a === 'pnext') nextPractice();
    else if (a === 'estart') { const c = course(), sc = b.dataset.sec != null && c.sections ? c.sections[+b.dataset.sec] : null; run = { mode: 'exam', grade: p.grade, subj: subjId(), qs: sc ? c.exam.slice(sc.from, sc.to) : c.exam, off: sc ? sc.from : 0, sec: sc ? +b.dataset.sec : null, i: 0, answers: [], t0: Date.now() }; render(); }
    else if (a === 'eprev') { run.i = Math.max(0, run.i - 1); render(); }
    else if (a === 'enext') { run.i = Math.min(run.qs.length - 1, run.i + 1); render(); }
    else if (a === 'ejump') { run.i = +b.dataset.i; render(); }
    else if (a === 'efinish') finishExam();
  });
  document.addEventListener('change', e => {
    const k = e.target.dataset && e.target.dataset.vset, p = me(); if (!k || !p) return;
    p.voice = Object.assign(voicePrefs(), { [k]: e.target.value }); if (k === 'accent') p.voice.name = '';
    if (speaking) { speakToken = 0; stopClip(); if ('speechSynthesis' in window) speechSynthesis.cancel(); speaking = false; }
    save(); pushSoon(); render(true);
  });
  document.addEventListener('input', e => { const f = e.target.dataset && e.target.dataset.f; if (f == null || !run) return; const arr = run.answers[run.i] || (run.answers[run.i] = []); arr[+f] = e.target.value; });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || !run || !e.target.matches || !e.target.matches('input[data-f]')) return; e.preventDefault();
    const ins = Array.from(document.querySelectorAll('input[data-f]')), k = ins.indexOf(e.target);
    if (k + 1 < ins.length) ins[k + 1].focus(); else if (run.mode === 'practice') lockPractice(); else if (run.i + 1 < run.qs.length) { run.i++; render(); }
  });
  document.addEventListener('submit', e => { if (e.target.id === 'authForm') { e.preventDefault(); onAuth(e.target); } else if (e.target.dataset.admin) { e.preventDefault(); onAdmin(e.target); } });
  window.addEventListener('hashchange', () => render());
  window.addEventListener('beforeunload', e => { if (run && run.mode === 'exam' && run.answers.length) { e.preventDefault(); e.returnValue = ''; } });
  render();
  bootSync();
})();
