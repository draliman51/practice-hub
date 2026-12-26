/* Asir Peaks Academy — app */
(function () {
  'use strict';
  const DATA = window.APA_DATA, KEY = 'apa.v1', CONTACT = 'dr.alim0051@gmail.com';
  const $ = (s, r) => (r || document).querySelector(s);
  const app = $('#app');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plain = h => String(h).replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const pickOne = a => a[Math.floor(Math.random() * a.length)];

  /* ── storage ── */
  let mem = { profiles: {}, current: null, theme: null, lang: 'ar' };
  try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.profiles) mem = Object.assign(mem, s); } catch (e) { }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { } };
  const me = () => mem.current && mem.profiles[mem.current] || null;
  if (!mem.theme) mem.theme = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';

  /* ── public text (Arabic / English) ── */
  const T = {
    ar: {
      name: 'أكاديمية قمم عسير', tag: 'نصعد بالعلم… قمةً قمة', sub: 'منصة تعليمية للمنهج الأمريكي للمرحلة الابتدائية: شرح مبسّط بالصوت والصورة، تمارين فورية، واختبارات بتقارير واضحة.',
      start: 'ابدأ الآن', signin: 'تسجيل الدخول', how: 'كيف تعمل المنصة؟',
      s1: 'اختر صفّك', s1d: 'الصف الرابع أو السادس.', s2: 'تعلّم وتمرّن', s2d: 'دروس قصيرة مع شرح صوتي وتمارين تُصحَّح فوراً.', s3: 'اختبر نفسك', s3d: 'اختبار شامل ينتهي بتقرير ومفتاح إجابات.',
      grades: 'الصفوف المتاحة', g4: 'الصف الرابع', g6: 'الصف السادس', math: 'الرياضيات', lessons: 'دروس', questions: 'سؤال اختبار',
      about: 'من نحن', aboutText: 'علي بن منصور، والدٌ لطفلين، شغوفٌ بالتقنية.', contact: 'للتواصل', chooseGrade: 'اختر الصف', chooseGradeSub: 'اختر صفّك الدراسي لنجهّز لك مقرراتك.',
      back: 'رجوع', signup: 'حساب جديد', haveAcc: 'لدي حساب', childName: 'اسم الطالب/ـة', username: 'اسم المستخدم', usernameHint: 'أحرف إنجليزية وأرقام، 3 خانات على الأقل', email: 'بريد وليّ الأمر', iam: 'أنا', boy: 'ولد', girl: 'بنت', age: 'العمر', grade: 'الصف',
      create: 'أنشئ حسابي', enter: 'دخول', deviceNote: 'يُحفظ حسابك وتقدّمك على هذا الجهاز. يمكن تسجيل أكثر من طفل بالبريد نفسه بأسماء مستخدمين مختلفة.',
      eName: 'اكتب اسم الطالب.', eUser: 'اسم المستخدم: أحرف إنجليزية وأرقام فقط (3 خانات أو أكثر).', eTaken: 'اسم المستخدم مستخدم من قبل على هذا الجهاز.', eEmail: 'اكتب بريداً إلكترونياً صحيحاً.', eAge: 'اكتب العمر (من 6 إلى 16).', ePin: 'الباسكود يجب أن يكون 4 أرقام.', eNo: 'اسم المستخدم أو الباسكود غير صحيح، أو أن الحساب غير موجود على هذا الجهاز.', pin: 'الباسكود (4 أرقام)', pinHint: 'احفظه جيداً: ستدخل به في كل مرة',
      rights: 'أكاديمية قمم عسير', after: 'بعد الدخول تكون الدروس والاختبارات باللغة الإنجليزية.'
    },
    en: {
      name: 'Asir Peaks Academy', tag: 'Climbing to the top, one peak at a time', sub: 'A learning platform for the American elementary curriculum: simple lessons with audio and pictures, instant practice, and exams with clear reports.',
      start: 'Get started', signin: 'Sign in', how: 'How it works',
      s1: 'Choose your grade', s1d: 'Grade 4 or Grade 6.', s2: 'Learn & practice', s2d: 'Short lessons with audio and instantly checked exercises.', s3: 'Test yourself', s3d: 'A full exam that ends with a report and answer key.',
      grades: 'Available grades', g4: 'Grade 4', g6: 'Grade 6', math: 'Mathematics', lessons: 'lessons', questions: 'exam questions',
      about: 'About us', aboutText: 'Ali bin Mansour — a father of two with a passion for technology.', contact: 'Contact', chooseGrade: 'Choose your grade', chooseGradeSub: 'Pick your grade and we will get your subjects ready.',
      back: 'Back', signup: 'New account', haveAcc: 'I have an account', childName: "Student's name", username: 'Username', usernameHint: 'English letters and numbers, at least 3', email: "Parent's email", iam: 'I am a', boy: 'Boy', girl: 'Girl', age: 'Age', grade: 'Grade',
      create: 'Create my account', enter: 'Sign in', deviceNote: 'Your account and progress are saved on this device. Several children can share one email with different usernames.',
      eName: "Enter the student's name.", eUser: 'Username: English letters and numbers only (3 or more).', eTaken: 'This username is already used on this device.', eEmail: 'Enter a valid email address.', eAge: 'Enter an age from 6 to 16.', ePin: 'The passcode must be 4 digits.', eNo: 'Wrong username or passcode, or this account is not on this device.', pin: 'Passcode (4 digits)', pinHint: 'Remember it: you will use it every time you sign in',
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
  function same(a, b) { a = norm(a); b = norm(b); if (a === '' || b === '') return false; if (a === b) return true; const x = Number(a), y = Number(b); return isFinite(x) && isFinite(y) && Math.abs(x - y) < 1e-9; }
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
  function viz(v) {
    if (!v) return '';
    if (v.kind === 'area') return `<div class="viz"><table class="area"><tr><td class="hd"></td>${v.cols.map(c => `<td class="hd">${esc(typeof c === 'number' ? c.toLocaleString('en-US') : c)}</td>`).join('')}</tr>${v.rows.map((r, i) => `<tr><td class="hd">${esc(r)}</td>${v.cells[i].map(c => `<td class="${c === '?' ? 'miss' : ''}">${esc(typeof c === 'number' ? c.toLocaleString('en-US') : c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
    if (v.kind === 'vmul') return `<div class="viz"><div class="vmul"><span>${v.a}</span><span>× ${v.b}</span><hr>${v.steps ? v.steps.map(s => `<span class="st">${s.toLocaleString('en-US')}</span>`).join('') + `<hr><span><b>${v.ans.toLocaleString('en-US')}</b></span>` : '<span class="q">?</span>'}</div></div>`;
    if (v.kind === 'bar') return `<div class="viz"><div class="tape">${Array(Math.min(v.n, 10)).fill(0).map(() => `<i>${v.val}</i>`).join('')}</div><small>${v.n} groups of ${v.val}</small></div>`;
    if (v.kind === 'pct') return `<div class="viz"><div class="pct"><i style="width:${v.p}%"></i><b>${v.label || v.p + '%'}</b></div><small>0% &nbsp;—&nbsp; 100%</small></div>`;
    if (v.kind === 'pow') return `<div class="viz"><div class="pow">${Array(v.e).fill(`<i>${v.b}</i>`).join('<u>×</u>')}</div><small>${v.b} is multiplied ${v.e} times</small></div>`;
    if (v.kind === 'frac') return `<div class="viz"><div class="expr"><span class="fr"><i>${v.top}</i><i>${v.bot}</i></span></div></div>`;
    if (v.kind === 'expr') return `<div class="viz"><div class="expr">${v.html}</div></div>`;
    return '';
  }

  /* ── speech ── */
  let speaking = false;
  function speak(text) {
    if (!('speechSynthesis' in window)) { toast('Audio is not supported on this browser.'); return; }
    if (speaking) { speechSynthesis.cancel(); speaking = false; syncSpeak(); return; }
    const say = plain(text).replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/−/g, ' minus ').replace(/=/g, ' equals ').replace(/→/g, ', then ').replace(/\^(\w+)/g, ' to the power of $1 ').replace(/R(\d)/g, 'remainder $1').replace(/%/g, ' percent ').replace(/\//g, ' over ');
    const u = new SpeechSynthesisUtterance(say); u.lang = 'en-US'; u.rate = 0.88; u.pitch = 1.05;
    const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); const best = vs.find(v => /Samantha|Google US English|Jenny|Aria|Natural/i.test(v.name)) || vs.find(v => /en-US/i.test(v.lang)) || vs[0]; if (best) u.voice = best;
    u.onend = u.onerror = () => { speaking = false; syncSpeak(); };
    speechSynthesis.cancel(); speechSynthesis.speak(u); speaking = true; syncSpeak();
  }
  function syncSpeak() { const b = $('[data-act="listen"]'); if (b) { b.classList.toggle('on', speaking); b.innerHTML = speaking ? '⏹ Stop' : '🔊 Listen to the lesson'; } }
  if ('speechSynthesis' in window) speechSynthesis.getVoices();
  function toast(msg) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; document.body.appendChild(d); setTimeout(() => d.remove(), 3200); }

  /* ── state for running practice / exam ── */
  let run = null, authTab = 'up', authErr = '';
  const course = () => { const p = me(); return p ? DATA[p.grade].subjects.math : null; };

  /* ── layout ── */
  function header(pub) {
    const p = me();
    return `<header class="top"><a class="brand" href="#/${p && !pub ? 'subjects' : ''}"><img src="logo.webp" alt=""><span>${pub ? esc(t('name')) : 'Asir Peaks<i class="hide-s"> Academy</i>'}</span></a><nav>
      ${pub ? `<button class="chip" data-act="lang" aria-label="Language">${mem.lang === 'ar' ? 'English' : 'العربية'}</button>` : ''}
      ${p && !pub ? `<a class="chip" href="#/reports">📊 <span class="hide-s">My reports</span></a>` : ''}
      <button class="chip icon" data-act="theme" aria-label="Light or dark mode">${mem.theme === 'dark' ? '☀️' : '🌙'}</button>
      ${p && !pub ? `<button class="chip" data-act="out" title="Sign out">${p.gender === 'girl' ? '👧' : '👦'} <span class="hide-s">${esc(p.name.split(' ')[0])} ·</span> Exit</button>` : ''}
    </nav></header>`;
  }
  const crumb = (items) => `<div class="crumb">${items.map(([l, h]) => h ? `<a href="${h}">${l}</a>` : `<span>${l}</span>`).join('<i>›</i>')}</div>`;

  /* ── public pages ── */
  function vHome() {
    const p = me(), cnt = g => DATA[g].subjects.math;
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
      <section><h2>${esc(t('grades'))}</h2><div class="grid2">${[4, 6].map(g => `<a class="card grade" href="#/auth/up/${g}"><span class="gnum">${g}</span><div><h3>${esc(t('g' + g))}</h3><p>${esc(t('math'))} · ${cnt(g).lessons.length} ${esc(t('lessons'))} · ${cnt(g).exam.length} ${esc(t('questions'))}</p></div></a>`).join('')}</div></section>
      <section class="about" id="about"><div class="card"><h2>${esc(t('about'))}</h2><p class="lead">${esc(t('aboutText'))}</p></div>
        <div class="card"><h2>${esc(t('contact'))}</h2><p><a class="mail" href="mailto:${CONTACT}" dir="ltr">✉️ ${CONTACT}</a></p></div></section>
      <footer>© ${new Date().getFullYear()} ${esc(t('rights'))}</footer></main>`;
  }
  function vGrades() {
    return header(true) + `<main class="pub narrow"><a class="backlink" href="#/">‹ ${esc(t('back'))}</a><h1>${esc(t('chooseGrade'))}</h1><p class="lead">${esc(t('chooseGradeSub'))}</p>
      <div class="grid2">${[4, 6].map(g => `<a class="card grade tall" href="#/auth/up/${g}"><span class="gnum">${g}</span><div><h3>${esc(t('g' + g))}</h3><p>${esc(t('math'))}</p></div></a>`).join('')}</div></main>`;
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
  function onAuth(form) {
    const fd = new FormData(form), username = String(fd.get('username') || '').trim().toLowerCase(), email = String(fd.get('email') || '').trim().toLowerCase(), pin = String(fd.get('pin') || '').trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
    authErr = '';
    if (authTab === 'in') {
      const p = mem.profiles[username];
      if (!/^\d{4}$/.test(pin)) authErr = t('ePin'); else if (!p || (p.pin && p.pin !== pin)) authErr = t('eNo'); else { if (!p.pin) p.pin = pin; mem.current = username; save(); location.hash = '#/subjects'; return; }
    } else {
      const name = String(fd.get('name') || '').trim(), age = parseInt(fd.get('age'), 10);
      if (!name) authErr = t('eName'); else if (!/^[a-z0-9_]{3,20}$/.test(username)) authErr = t('eUser'); else if (mem.profiles[username]) authErr = t('eTaken');
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) authErr = t('eEmail'); else if (!(age >= 6 && age <= 16)) authErr = t('eAge'); else if (!/^\d{4}$/.test(pin)) authErr = t('ePin');
      else { mem.profiles[username] = { name, username, email, pin, gender: fd.get('gender') === 'girl' ? 'girl' : 'boy', age, grade: fd.get('grade') === '6' ? 6 : 4, done: {}, attempts: [] }; mem.current = username; save(); location.hash = '#/subjects'; return; }
    }
    const e = $('.err'); if (e) e.textContent = authErr;
  }

  /* ── student pages (English) ── */
  function vSubjects() {
    const p = me(), c = course(), done = c.lessons.filter(l => p.done[p.grade + ':' + l.id]).length, last = p.attempts.filter(a => a.grade === p.grade).slice(-1)[0];
    return header() + `<main><div class="hello"><div><p class="eyebrow">${esc(DATA[p.grade].label)} <button class="link" data-act="switch">switch grade</button></p><h1>Hi ${esc(p.name.split(' ')[0])}! ${p.gender === 'girl' ? '👧' : '👦'}</h1><p class="lead">Pick a subject and let’s climb today’s peak. 🏔️</p></div></div>
      <h2>Your subjects</h2>
      <a class="card subject" href="#/math"><span class="sicon">${c.icon}</span><div class="grow"><h3>${c.title}</h3><p>${c.lessons.length} lessons · ${c.exam.length} exam questions</p>
        <div class="meter"><i style="width:${Math.round(done / c.lessons.length * 100)}%"></i></div><small>${done} of ${c.lessons.length} lessons finished${last ? ` · last exam ${last.score}/${last.total}` : ''}</small></div><span class="go">›</span></a>
      <p class="muted center">More subjects will appear here when they are added.</p></main>`;
  }
  function vSubject() {
    const p = me(), c = course();
    return header() + `<main>${crumb([['Subjects', '#/subjects'], [c.title]])}<h1>${c.title}</h1><p class="lead">${esc(DATA[p.grade].label)} · ${esc(c.examTitle)}</p>
      <div class="grid2 gates">
        <a class="card gate learn" href="#/lessons"><span class="gicon">📖</span><h2>Lessons &amp; Practice</h2><p>Learn each idea with pictures and audio, then practise with instant feedback.</p><span class="btn">Start learning</span></a>
        <a class="card gate test" href="#/exam"><span class="gicon">📝</span><h2>Exam</h2><p>${c.exam.length} questions from your revision sheet. Get a full report with the answer key.</p><span class="btn alt">Take the exam</span></a>
      </div></main>`;
  }
  function vLessons() {
    const p = me(), c = course();
    return header() + `<main>${crumb([['Subjects', '#/subjects'], [c.title, '#/math'], ['Lessons']])}<h1>Lessons &amp; Practice</h1>
      <div class="list">${c.lessons.map((l, i) => { const d = p.done[p.grade + ':' + l.id]; return `<a class="card lesson" href="#/lesson/${l.id}"><span class="licon">${l.icon}</span><div class="grow"><small>Lesson ${i + 1}</small><h3>${l.title}</h3><p>${l.intro}</p></div>${d ? `<span class="badge ok">★ ${d.best}/${d.total}</span>` : '<span class="go">›</span>'}</a>`; }).join('')}</div></main>`;
  }
  function vLesson(id) {
    const c = course(), l = c.lessons.find(x => x.id === id); if (!l) return vLessons();
    return header() + `<main class="read">${crumb([[c.title, '#/math'], ['Lessons', '#/lessons'], [l.title]])}
      <div class="lhead"><span class="licon big">${l.icon}</span><div><h1>${l.title}</h1><p class="lead">${l.intro}</p></div></div>
      <button class="btn ghost" data-act="listen" data-id="${l.id}">🔊 Listen to the lesson</button>
      ${l.blocks.map(b => b.v ? viz(b.v) : b.tip ? `<div class="tip"><b>💡 Remember</b><p>${b.tip}</p></div>` : `<div class="card block"><h3>${b.h}</h3><p>${b.p}</p></div>`).join('')}
      <div class="cta center"><button class="btn big" data-act="practice" data-id="${l.id}">Practise now — 6 questions</button></div></main>`;
  }

  function qBody(q, ans, locked) {
    let h = `<div class="qtext">${q.q || 'Compare using &lt;, &gt; or =.'}</div>${viz(q.v)}`;
    if (q.t === 'mcq') h += `<div class="opts">${q.opts.map((o, i) => `<button class="opt ${ans === i ? 'sel' : ''} ${locked ? (i === q.a ? 'good' : ans === i ? 'bad' : '') : ''}" data-act="pick" data-i="${i}" ${locked ? 'disabled' : ''}><b>${'ABCD'[i]}</b><span>${o}</span></button>`).join('')}</div>`;
    else if (q.t === 'cmp') h += `<div class="cmp"><span class="side">${esc(q.l)}</span><div class="signs">${['<', '=', '>'].map(s => `<button class="sign ${ans === s ? 'sel' : ''} ${locked ? (s === q.a ? 'good' : ans === s ? 'bad' : '') : ''}" data-act="sign" data-s="${esc(s)}" ${locked ? 'disabled' : ''}>${esc(s)}</button>`).join('')}</div><span class="side">${esc(q.r)}</span></div>`;
    else h += `<div class="fields ${q.fields.some(f => f.pre && f.pre.length > 1) ? 'stack' : ''}">${q.fields.map((fl, i) => { const numeric = fl.a.every(x => /^[\d.]+$/.test(x)); const v = (ans || [])[i] || ''; const ok = locked && fl.a.some(x => same(x, v)); return `<label class="fld">${fl.pre ? `<em>${esc(fl.pre)}</em>` : ''}<input data-f="${i}" value="${esc(v)}" inputmode="${numeric ? 'decimal' : 'text'}" autocomplete="off" autocapitalize="none" placeholder="?" ${locked ? 'disabled class="' + (ok ? 'good' : 'bad') + '"' : ''}>${fl.post ? `<em>${esc(fl.post)}</em>` : ''}</label>`; }).join('')}</div>`;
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
    return header() + `<main class="read">${crumb([[c.title, '#/math'], [l.title, '#/lesson/' + l.id], ['Practice']])}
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
    else { run.done = true; const p = me(), k = run.grade + ':' + run.lesson.id, prev = p.done[k]; p.done[k] = { best: Math.max(run.score, prev ? prev.best : 0), total: run.qs.length, last: run.score, date: Date.now() }; save(); }
    render();
  }
  function mailPractice() {
    const p = me(), body = `Asir Peaks Academy — Practice report\n\nStudent: ${p.name} (${DATA[run.grade].label})\nSubject: Mathematics\nLesson: ${run.lesson.title}\nScore: ${run.score} / ${run.qs.length}\nDate: ${new Date().toLocaleString('en-GB')}\n\n` + run.qs.map((q, i) => `${i + 1}. ${isRight(q, run.answers[i]) ? '✓' : '✗'} ${plain(q.q || q.l + ' ? ' + q.r)} → ${plain(correctHTML(q))}`).join('\n');
    return `mailto:${encodeURIComponent(p.email)}?subject=${encodeURIComponent('Practice report — ' + p.name + ' — ' + run.lesson.title)}&body=${encodeURIComponent(body)}`;
  }

  /* exam */
  function vExam() {
    const p = me(), c = course();
    if (!run || run.mode !== 'exam' || run.grade !== p.grade) {
      return header() + `<main class="read center">${crumb([['Subjects', '#/subjects'], [c.title, '#/math'], ['Exam']])}<div class="card result"><span class="gicon">📝</span><h1>${esc(c.examTitle)}</h1><p class="lead">${esc(DATA[p.grade].label)} · ${c.title} · ${c.exam.length} questions</p>
        <ul class="rules"><li>Take your time — there is no timer to beat.</li><li>You can go back and change any answer.</li><li>When you finish, you get a report that explains every mistake.</li></ul>
        <div class="cta"><button class="btn big" data-act="estart">Start the exam</button></div></div></main>`;
    }
    const q = run.qs[run.i], ans = run.answers[run.i], n = run.qs.length, count = run.qs.filter((x, i) => answered(x, run.answers[i])).length;
    return header() + `<main class="read"><div class="ehead"><b>${esc(c.examTitle)}</b><span>${count} of ${n} answered</span></div>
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
    p.attempts.push({ id, date: Date.now(), grade: run.grade, score, total: n, secs: Math.round((Date.now() - run.t0) / 1000), answers: run.answers.slice() });
    if (p.attempts.length > 20) p.attempts = p.attempts.slice(-20);
    save(); run = null; location.hash = '#/report/' + id;
  }
  function vReport(id) {
    const p = me(), at = p.attempts.find(a => a.id === id); if (!at) return vReports();
    const c = DATA[at.grade].subjects.math, qs = c.exam, pc = Math.round(at.score / at.total * 100);
    const topics = c.lessons.map(l => { const idx = qs.map((q, i) => q.k === l.id ? i : -1).filter(i => i >= 0); return { l, n: idx.length, ok: idx.filter(i => isRight(qs[i], at.answers[i])).length }; }).filter(x => x.n);
    const wrong = qs.map((q, i) => i).filter(i => !isRight(qs[i], at.answers[i]));
    const msg = pc >= 90 ? 'Outstanding! You are standing on the peak! 🏔️' : pc >= 75 ? 'Great work! Just a few steps from the top.' : pc >= 50 ? 'Good effort! Review the lessons below and try again.' : 'Every climber starts somewhere. Study the lessons below and you will go higher!';
    const item = (i, showGiven) => { const q = qs[i], ok = isRight(q, at.answers[i]); return `<div class="rev ${ok ? 'ok' : 'no'}"><p class="qno">${ok ? '✓' : '✗'} Question ${i + 1}</p><div class="qtext">${q.q || `Compare: ${esc(q.l)} ◯ ${esc(q.r)}`}</div>${viz(q.v)}${showGiven ? `<p>Your answer: <span class="given">${givenHTML(q, at.answers[i])}</span></p>` : ''}<p>Correct answer: <strong>${correctHTML(q)}</strong></p><p class="why">💡 ${q.ex}</p></div>`; };
    return header() + `<main class="read report">${crumb([['Subjects', '#/subjects'], ['My reports', '#/reports'], ['Exam report']])}
      <div class="card result"><div class="ring" style="--p:${pc}"><b>${pc}%</b></div><h1>${at.score} / ${at.total}</h1><p class="lead">${msg}</p>
        <p class="muted">${esc(p.name)} · ${esc(DATA[at.grade].label)} · ${c.title} — ${esc(c.examTitle)}<br>${new Date(at.date).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })} · ${Math.max(1, Math.round(at.secs / 60))} min</p>
        <div class="cta noprint"><a class="btn" href="${mailReport(at, c, topics, wrong)}">✉️ Email report to parent</a><button class="btn ghost" data-act="print">🖨 Print / save PDF</button><a class="btn ghost" href="#/exam">Try again</a></div></div>
      <h2>How you did in each topic</h2><div class="card">${topics.map(x => `<div class="trow"><span>${x.l.icon} ${x.l.title}</span><div class="meter ${x.ok / x.n < 0.6 ? 'low' : ''}"><i style="width:${x.ok / x.n * 100}%"></i></div><b>${x.ok}/${x.n}</b>${x.ok < x.n ? `<a class="noprint" href="#/lesson/${x.l.id}">Review</a>` : '<em>★</em>'}</div>`).join('')}</div>
      <h2>${wrong.length ? `Let’s fix ${wrong.length} mistake${wrong.length > 1 ? 's' : ''}` : 'No mistakes — amazing! 🎉'}</h2>${wrong.map(i => item(i, true)).join('')}
      <details class="key"><summary>Full answer key (${at.total} questions)</summary>${qs.map((q, i) => item(i, false)).join('')}</details></main>`;
  }
  function mailReport(at, c, topics, wrong) {
    const p = me(); let body = `Asir Peaks Academy — Exam report\n\nStudent: ${p.name} (${DATA[at.grade].label})\nExam: ${c.title} — ${c.examTitle}\nScore: ${at.score} / ${at.total} (${Math.round(at.score / at.total * 100)}%)\nDate: ${new Date(at.date).toLocaleString('en-GB')}\n\nBy topic:\n` + topics.map(x => `- ${x.l.title}: ${x.ok}/${x.n}`).join('\n') + `\n\nAnswer key (✗ = needs review):\n`;
    const lines = c.exam.map((q, i) => `${i + 1}${wrong.includes(i) ? ' ✗' : ''}: ${plain(correctHTML(q)).replace(/\s+/g, ' ')}`);
    for (const l of lines) { if (encodeURIComponent(body + l).length > 1750) { body += '…(open the platform for the full key)'; break; } body += l + '\n'; }
    return `mailto:${encodeURIComponent(p.email)}?subject=${encodeURIComponent('Exam report — ' + p.name + ' — ' + at.score + '/' + at.total)}&body=${encodeURIComponent(body)}`;
  }
  function vReports() {
    const p = me(), list = p.attempts.slice().reverse();
    return header() + `<main class="read">${crumb([['Subjects', '#/subjects'], ['My reports']])}<h1>My reports</h1>
      ${list.length ? `<div class="list">${list.map(a => `<a class="card lesson" href="#/report/${a.id}"><span class="licon">📝</span><div class="grow"><small>${new Date(a.date).toLocaleDateString('en-GB', { dateStyle: 'medium' })}</small><h3>${esc(DATA[a.grade].label)} · Mathematics exam</h3></div><span class="badge ${a.score / a.total >= 0.6 ? 'ok' : ''}">${a.score}/${a.total}</span></a>`).join('')}</div>` : `<div class="card center"><p class="lead">No exam reports yet.</p><a class="btn" href="#/exam">Take your first exam</a></div>`}
      <h2>Lesson practice</h2><div class="card">${[4, 6].map(g => DATA[g].subjects.math.lessons.filter(l => p.done[g + ':' + l.id]).map(l => `<div class="trow"><span>${l.icon} ${l.title} <small>(${DATA[g].label})</small></span><b>best ${p.done[g + ':' + l.id].best}/${p.done[g + ':' + l.id].total}</b></div>`).join('')).join('') || '<p class="muted">Finish a lesson practice to see it here.</p>'}</div></main>`;
  }

  /* ── router ── */
  function render(keepScroll) {
    const h = location.hash.replace(/^#\/?/, '').split('/'), p = me(), pubRoutes = ['', 'grades', 'auth'];
    let route = h[0] || '';
    if (!p && !pubRoutes.includes(route)) { location.hash = '#/auth/in'; return; }
    if (p && route === 'auth') { location.hash = '#/subjects'; return; }
    const pub = pubRoutes.includes(route), d = document.documentElement;
    d.lang = pub ? mem.lang : 'en'; d.dir = pub && mem.lang === 'ar' ? 'rtl' : 'ltr';
    d.dataset.theme = mem.theme; d.dataset.kid = p && !pub ? p.gender : ''; d.dataset.age = p && !pub ? (p.grade === 4 ? 'young' : 'older') : '';
    if (route !== 'lesson' && speaking) { speechSynthesis.cancel(); speaking = false; }
    if (route !== 'auth') authErr = '';
    const V = { '': vHome, grades: vGrades, auth: () => vAuth(h[1], h[2]), subjects: vSubjects, math: vSubject, lessons: vLessons, lesson: () => vLesson(h[1]), practice: vPractice, exam: vExam, report: () => vReport(h[1]), reports: vReports };
    const y = window.scrollY; app.innerHTML = (V[route] || vHome)(); if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
    const first = $('.qcard input:not([disabled])'); if (first && !keepScroll && window.innerWidth > 700) first.focus();
  }

  /* ── events ── */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act, p = me();
    if (a === 'theme') { mem.theme = mem.theme === 'dark' ? 'light' : 'dark'; save(); render(true); }
    else if (a === 'lang') { mem.lang = mem.lang === 'ar' ? 'en' : 'ar'; save(); render(true); }
    else if (a === 'out') { if (confirm('Sign out?')) { mem.current = null; run = null; save(); location.hash = '#/'; } }
    else if (a === 'switch') { p.grade = p.grade === 4 ? 6 : 4; run = null; save(); render(); }
    else if (a === 'listen') { const l = course().lessons.find(x => x.id === b.dataset.id); speak([l.title, l.intro].concat(l.blocks.map(x => x.v ? '' : x.tip ? 'Remember: ' + x.tip : x.h + '. ' + x.p)).join('. ')); }
    else if (a === 'practice') startPractice(b.dataset.id), render();
    else if (a === 'print') window.print();
    else if (a === 'pick' || a === 'sign') {
      const val = a === 'pick' ? +b.dataset.i : b.dataset.s; run.answers[run.i] = val;
      if (run.mode === 'practice') lockPractice(); else render(true);
    }
    else if (a === 'pcheck') lockPractice();
    else if (a === 'pnext') nextPractice();
    else if (a === 'estart') { run = { mode: 'exam', grade: p.grade, qs: course().exam, i: 0, answers: [], t0: Date.now() }; render(); }
    else if (a === 'eprev') { run.i = Math.max(0, run.i - 1); render(); }
    else if (a === 'enext') { run.i = Math.min(run.qs.length - 1, run.i + 1); render(); }
    else if (a === 'ejump') { run.i = +b.dataset.i; render(); }
    else if (a === 'efinish') finishExam();
  });
  document.addEventListener('input', e => { const f = e.target.dataset && e.target.dataset.f; if (f == null || !run) return; const arr = run.answers[run.i] || (run.answers[run.i] = []); arr[+f] = e.target.value; });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || !run || !e.target.matches || !e.target.matches('input[data-f]')) return; e.preventDefault();
    const ins = Array.from(document.querySelectorAll('input[data-f]')), k = ins.indexOf(e.target);
    if (k + 1 < ins.length) ins[k + 1].focus(); else if (run.mode === 'practice') lockPractice(); else if (run.i + 1 < run.qs.length) { run.i++; render(); }
  });
  document.addEventListener('submit', e => { if (e.target.id === 'authForm') { e.preventDefault(); onAuth(e.target); } });
  window.addEventListener('hashchange', () => render());
  window.addEventListener('beforeunload', e => { if (run && run.mode === 'exam' && run.answers.length) { e.preventDefault(); e.returnValue = ''; } });
  render();
})();
