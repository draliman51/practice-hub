/* Asir Peaks Academy — French (Grade 4 & Grade 6). Explanations are in English; French words are marked so they are read with a French voice. */
(function () {
  const D = window.APA_DATA; if (!D) return;
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[R(0, a.length - 1)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i);[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fr = s => `<b class="fr">${s}</b>`;
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const P = (p, f, en) => ({ p, fr: f, en });
  const an = w => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
  const pics = (items, big) => ({ kind: 'pics', items, big: !!big });
  /* exam question builders: every question carries a short explanation (ex) and a step-by-step solution (sol) */
  const mc = (k, q, opts, correct, ask, steps, v) => ({ k, t: 'mcq', q, opts: opts.map(o => fr(o)), a: opts.indexOf(correct), ex: steps[steps.length - 1], v, sol: { ask, steps } });
  const inp = (k, q, fields, ask, steps, v) => ({ k, t: 'inp', q, fields: fields.map(f => Array.isArray(f) || typeof f === 'string' ? { a: [].concat(f) } : f), ex: steps[steps.length - 1], v, sol: { ask, steps } });
  /* practice question builders */
  // options: plain digits stay as they are, '=text' is English (shown without the '='), everything else is French
  const pm = (q, correct, wrongs, ex, v) => { const w = []; wrongs.forEach(x => { if (x !== correct && !w.includes(x)) w.push(x); }); const opts = shuf([correct, ...w.slice(0, 3)]); return { t: 'mcq', q, opts: opts.map(o => o.charAt(0) === '=' ? o.slice(1) : /^\d+$/.test(o) ? o : fr(o)), a: opts.indexOf(correct), ex, v }; };

  const NUM = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt'];
  // [picture, article, noun, English, gender]
  const SCHOOL = [['🎒', 'un', 'cartable', 'school bag', 'm'], ['svg:case', 'une', 'trousse', 'pencil case', 'f'], ['📕', 'un', 'livre', 'book', 'm'], ['📓', 'un', 'cahier', 'notebook', 'm'], ['✏️', 'un', 'crayon', 'pencil', 'm'], ['🖊️', 'un', 'stylo', 'pen', 'm'], ['svg:eraser', 'une', 'gomme', 'eraser', 'f'], ['🪑', 'une', 'chaise', 'chair', 'f'], ['svg:table', 'une', 'table', 'table', 'f'], ['⚽', 'un', 'ballon', 'ball', 'm']];
  const FOOD = [['🍓', 'fraise', 'strawberry', 'f'], ['🍊', 'orange', 'orange', 'f'], ['🍍', 'ananas', 'pineapple', 'm'], ['🥝', 'kiwi', 'kiwi', 'm'], ['🍋', 'citron', 'lemon', 'm'], ['🍌', 'banane', 'banana', 'f'], ['🥭', 'mangue', 'mango', 'f'], ['🍒', 'cerise', 'cherry', 'f'], ['🍎', 'pomme', 'apple', 'f'], ['🍅', 'tomate', 'tomato', 'f'], ['🧅', 'oignon', 'onion', 'm'], ['🥒', 'concombre', 'cucumber', 'm'], ['🫑', 'poivron', 'pepper', 'm'], ['🍆', 'aubergine', 'eggplant', 'f']];
  const vowel = w => /^[aeiouhéè]/i.test(w);
  const def = (w, g) => vowel(w) ? "l'" + w : (g === 'm' ? 'le ' : 'la ') + w;
  const indef = (w, g) => (g === 'm' ? 'un ' : 'une ') + w;
  const plural = w => /s$/.test(w) ? w : w + 's';

  /* ═════════════════════════ GRADE 4 ═════════════════════════ */
  const g4lessons = [
    {
      id: 'fr-num', icon: '🔢', title: 'Numbers 0 to 20', intro: 'Count from zéro to vingt in French.',
      blocks: [
        { h: 'From 0 to 10', p: `0 ${fr('zéro')} • 1 ${fr('un')} • 2 ${fr('deux')} • 3 ${fr('trois')} • 4 ${fr('quatre')} • 5 ${fr('cinq')}<br>6 ${fr('six')} • 7 ${fr('sept')} • 8 ${fr('huit')} • 9 ${fr('neuf')} • 10 ${fr('dix')}` },
        { v: pics([P('✋', 'cinq', '5'), P('🔟', 'dix', '10'), P('🕛', 'douze', '12'), P('🎂', 'vingt', '20')]) },
        { h: 'From 11 to 16', p: `11 ${fr('onze')} • 12 ${fr('douze')} • 13 ${fr('treize')} • 14 ${fr('quatorze')} • 15 ${fr('quinze')} • 16 ${fr('seize')}<br>These six all end with the sound <b>-ze</b>.` },
        { h: 'From 17 to 20', p: `17 ${fr('dix-sept')} • 18 ${fr('dix-huit')} • 19 ${fr('dix-neuf')} • 20 ${fr('vingt')}<br>17, 18 and 19 are just <b>ten + number</b> joined with a little line (a hyphen).` },
        { h: 'Sums in words', p: `Do the sum with numbers first, then change each number into its French word.<br>2 + 3 = 5 → ${fr('deux + trois = cinq')}` },
        { tip: `${fr('quatre')} is 4 but ${fr('quatorze')} is 14. ${fr('cinq')} is 5 but ${fr('quinze')} is 15. Look at the ending!` }
      ],
      gen() {
        const n = R(0, 20), k = R(0, 2), others = () => shuf(NUM.filter((_, i) => i !== n)).slice(0, 3);
        if (k === 0) return pm(`How do we write <b>${n}</b> in French?`, NUM[n], others(), `${n} is ${fr(NUM[n])}.`);
        if (k === 1) { const w = []; while (w.length < 3) { const x = R(0, 20); if (x !== n && !w.includes(String(x))) w.push(String(x)); } return pm(`Which number is ${fr(NUM[n])}?`, String(n), w, `${fr(NUM[n])} is ${n}.`); }
        const a = R(1, 10), b = R(1, 10); return pm(`${fr(NUM[a] + ' + ' + NUM[b])} = ?`, NUM[a + b], shuf(NUM.filter((_, i) => i !== a + b && Math.abs(i - a - b) < 5)), `${fr(NUM[a])} is ${a} and ${fr(NUM[b])} is ${b}. ${a} + ${b} = ${a + b}, which is ${fr(NUM[a + b])}.`);
      }
    },
    {
      id: 'fr-cest', icon: '👉', title: "C'est… / Ce sont…", intro: 'Say what one thing is, or what many things are.',
      blocks: [
        { h: 'One thing', p: `Use ${fr("C'est")} for <b>one</b> thing or person. It means "It is" or "This is".<br>${fr("C'est un stylo.")} = It is a pen.` },
        { v: pics([P('🖊️', "C'est un stylo.", 'It is a pen.'), P('🖊️🖊️🖊️', 'Ce sont des stylos.', 'They are pens.')]) },
        { h: 'Many things', p: `Use ${fr('Ce sont')} for <b>more than one</b>. It means "They are" or "These are".<br>${fr('Ce sont des stylos.')} = They are pens.` },
        { h: 'Two questions', p: `${fr("Qu'est-ce que c'est ?")} = What is it? → the answer is a <b>thing</b>: ${fr("C'est une chaise.")}<br>${fr('Qui est-ce ?')} = Who is it? → the answer is a <b>person</b>: ${fr("C'est M. Lavigne.")}` },
        { tip: `Look at the little word after the gap. ${fr('un')} or ${fr('une')} → ${fr("C'est")}. ${fr('des')} → ${fr('Ce sont')}.` }
      ],
      gen() {
        const k = R(0, 3), s = pick(SCHOOL), f = pick(FOOD);
        if (k === 0) return pm(`…… ${fr(s[1] + ' ' + s[2])}.`, "C'est", ['Ce sont'], `${fr(s[1])} shows there is only one ${s[3]}, so we use ${fr("C'est")}.`, pics([P(s[0])], true));
        if (k === 1) return pm(`…… ${fr('des ' + plural(s[2]))}.`, 'Ce sont', ["C'est"], `${fr('des')} shows there are many, so we use ${fr('Ce sont')}.`, pics([P(s[0]), P(s[0]), P(s[0])], true));
        if (k === 2) return pm(`…… ${fr('des ' + plural(f[1]))}.`, 'Ce sont', ["C'est"], `${fr('des')} shows there are many, so we use ${fr('Ce sont')}.`, pics([P(f[0]), P(f[0])], true));
        return R(0, 1) ? pm(`${fr("Qu'est-ce que c'est ?")}`, `C'est ${s[1]} ${s[2]}.`, ["C'est M. Lavigne.", "C'est Marie."], `${fr("Qu'est-ce que c'est ?")} asks about a thing. A ${s[3]} is a thing.`)
          : pm(`${fr('Qui est-ce ?')}`, pick(["C'est M. Lavigne.", "C'est Marie.", 'Ce sont des garçons.']), [`C'est ${s[1]} ${s[2]}.`, `Ce sont des ${plural(s[2])}.`], `${fr('Qui est-ce ?')} asks about a person, not a thing.`);
      }
    },
    {
      id: 'fr-school', icon: '🎒', title: 'School things', intro: 'Name the things in your school bag and pencil case.',
      blocks: [
        { h: 'In the classroom', p: 'Tap a French word to hear it. Each word comes with its little word: <b>un</b> or <b>une</b>.' },
        { v: pics(SCHOOL.map(s => P(s[0], s[1] + ' ' + s[2], an(s[3])))) },
        { h: 'In the school bag', p: `Big things go in the school bag: ${fr('Dans un cartable')} → ${fr('une trousse')}, ${fr('des livres')}, ${fr('des cahiers')}.` },
        { h: 'In the pencil case', p: `Small things for writing go in the pencil case: ${fr('Dans une trousse')} → ${fr('un crayon')}, ${fr('un stylo')}, ${fr('une gomme')}.` },
        { tip: `${fr('dans')} means "in". The pencil case goes <b>inside</b> the school bag!` }
      ],
      gen() {
        const s = pick(SCHOOL), k = R(0, 2), oth = shuf(SCHOOL.filter(x => x !== s));
        if (k === 0) return pm('What is it in French?', s[1] + ' ' + s[2], oth.map(x => x[1] + ' ' + x[2]), `This is ${an(s[3])}: ${fr(s[1] + ' ' + s[2])}.`, pics([P(s[0])], true));
        if (k === 1) return pm(`What does ${fr(s[1] + ' ' + s[2])} mean?`, '=' + an(s[3]), oth.map(x => '=' + an(x[3])), `${fr(s[1] + ' ' + s[2])} means "${an(s[3])}".`);
        const small = pick([['un crayon', 1], ['un stylo', 1], ['une gomme', 1], ['des livres', 0], ['des cahiers', 0], ['une trousse', 0]]);
        return pm(`Where do we put it? ${fr(small[0])}`, small[1] ? 'Dans une trousse' : 'Dans un cartable', ['Dans une trousse', 'Dans un cartable'], small[1] ? `It is a small thing for writing, so it goes in the pencil case: ${fr('dans une trousse')}.` : `It is too big for a pencil case, so it goes in the school bag: ${fr('dans un cartable')}.`);
      }
    },
    {
      id: 'fr-indef', icon: '🅰️', title: 'Un, une, des', intro: 'The little words that mean "a" and "some".',
      blocks: [
        { h: 'Three little words', p: `${fr('un')} = a (for a <b>boy</b> word, masculine): ${fr('un livre')}<br>${fr('une')} = a (for a <b>girl</b> word, feminine): ${fr('une gomme')}<br>${fr('des')} = some (for <b>many</b>): ${fr('des livres')}` },
        { v: pics([P('📕', 'un livre', 'a book'), P('svg:eraser', 'une gomme', 'an eraser'), P('📚', 'des livres', 'some books')]) },
        { h: 'Making the plural', p: `To talk about many: change ${fr('un')} or ${fr('une')} to ${fr('des')}, and add <b>s</b> to the word.<br>${fr('un livre')} → ${fr('des livres')}<br>${fr('une gomme')} → ${fr('des gommes')}` },
        { h: 'In sentences', p: `${fr("C'est un cartable.")} ${fr("C'est une trousse.")} ${fr('Ce sont des tables.')}<br>${fr('Voilà')} means "Here is" or "Here are": ${fr('Voilà un poivron rouge.')}` },
        { tip: 'You cannot hear the final s in French, but you must write it!' }
      ],
      gen() {
        const k = R(0, 2), pool = SCHOOL.map(s => [s[0], s[2], s[3], s[4]]).concat(FOOD.filter(f => f[1] !== 'ananas')), w = pick(pool);
        if (k === 0) { const a = w[3] === 'm' ? 'un' : 'une'; return pm(`${fr("C'est")} …… ${fr(w[1])}.`, a, ['un', 'une', 'des'], `${fr(w[1])} is ${w[3] === 'm' ? 'masculine' : 'feminine'} and there is only one, so we use ${fr(a)}.`, pics([P(w[0])], true)); }
        if (k === 1) return pm(`${fr('Ce sont')} …… ${fr(plural(w[1]))}.`, 'des', ['un', 'une', 'des'], `${fr('Ce sont')} and the final s show there are many, so we use ${fr('des')}.`, pics([P(w[0]), P(w[0])], true));
        const one = indef(w[1], w[3]); return pm(`Put in the plural: ${fr(cap(one))} → ?`, 'des ' + plural(w[1]), ['des ' + w[1], one + 's', 'les ' + w[1]], `Change ${fr(one.split(' ')[0])} to ${fr('des')} and add s: ${fr('des ' + plural(w[1]))}.`);
      }
    },
    {
      id: 'fr-def', icon: '🏷️', title: "Le, la, l', les", intro: 'The little words that mean "the".',
      blocks: [
        { h: 'Four ways to say "the"', p: `${fr('le')} → masculine word: ${fr('le citron')}<br>${fr('la')} → feminine word: ${fr('la banane')}<br>${fr("l'")} → word that starts with a vowel (a, e, i, o, u): ${fr("l'orange")}<br>${fr('les')} → many: ${fr('les mangues')}` },
        { v: pics([P('🍋', 'le citron', 'the lemon'), P('🍌', 'la banane', 'the banana'), P('🍊', "l'orange", 'the orange'), P('🥭🥭', 'les mangues', 'the mangoes')]) },
        { h: 'Why the apostrophe?', p: `Two vowels do not like to touch. So ${fr('le')} and ${fr('la')} lose their vowel before a vowel: ${fr("l'ananas")}, ${fr("l'aubergine")}.<br>The same thing happens with ${fr('je')}: we write ${fr("j'aime")}, not "je aime".` },
        { h: 'Plural', p: `Change ${fr('le')}, ${fr('la')} or ${fr("l'")} to ${fr('les')} and add <b>s</b>: ${fr('le kiwi')} → ${fr('les kiwis')}. ${fr('la bouteille')} → ${fr('les bouteilles')}.` },
        { h: 'Two families of articles', p: `<b>Definite</b> articles (the): ${fr('le')}, ${fr('la')}, ${fr("l'")}, ${fr('les')}.<br><b>Indefinite</b> articles (a, some): ${fr('un')}, ${fr('une')}, ${fr('des')}.` },
        { tip: `First check: is there an s at the end? → ${fr('les')}. Then: does it start with a vowel? → ${fr("l'")}. If not, choose ${fr('le')} or ${fr('la')}.` }
      ],
      gen() {
        const k = R(0, 3), w = pick(FOOD);
        if (k === 0) { const a = vowel(w[1]) ? "l'" : w[3] === 'm' ? 'le' : 'la'; return pm(`…… ${fr(w[1])}`, a, ['le', 'la', "l'", 'les'], vowel(w[1]) ? `${fr(w[1])} starts with a vowel, so we use ${fr("l'")}.` : `${fr(w[1])} is ${w[3] === 'm' ? 'masculine' : 'feminine'} and there is only one, so we use ${fr(a)}.`, pics([P(w[0])], true)); }
        if (k === 1 && w[1] !== 'ananas') return pm(`…… ${fr(plural(w[1]))}`, 'les', ['le', 'la', "l'", 'les'], `The final s shows there are many, so we use ${fr('les')}.`, pics([P(w[0]), P(w[0])], true));
        if (k === 2 && w[1] !== 'ananas') { const one = def(w[1], w[3]); return pm(`Put in the plural: ${fr(cap(one))} → ?`, 'les ' + plural(w[1]), ['les ' + w[1], one + 's', 'des ' + w[1]], `Change the article to ${fr('les')} and add s: ${fr('les ' + plural(w[1]))}.`); }
        const a = pick(['le', 'la', "l'", 'les', 'un', 'une', 'des']), isDef = ['le', 'la', "l'", 'les'].includes(a);
        return pm(`What kind of article is ${fr(a)}?`, isDef ? '=Definite (the)' : '=Indefinite (a, some)', ['=Definite (the)', '=Indefinite (a, some)'], isDef ? `${fr(a)} means "the", so it is a definite article.` : `${fr(a)} means "${a === 'des' ? 'some' : 'a'}", so it is an indefinite article.`);
      }
    },
    {
      id: 'fr-food', icon: '🍎', title: 'Fruits & vegetables', intro: 'Name fruits and vegetables, and say what you like.',
      blocks: [
        { h: 'Fruits', p: 'Tap a French word to hear it.' },
        { v: pics(FOOD.slice(0, 9).map(f => P(f[0], def(f[1], f[3]), 'the ' + f[2]))) },
        { h: 'Vegetables', p: `Also: ${fr('les haricots verts')} = green beans, and ${fr('les petits pois')} = peas.` },
        { v: pics(FOOD.slice(9).map(f => P(f[0], def(f[1], f[3]), 'the ' + f[2]))) },
        { h: 'I like / I hate', p: `😀 ${fr("J'aime")} = I like: ${fr("J'aime la banane.")}<br>😖 ${fr('Je déteste')} = I hate: ${fr("Je déteste l'aubergine.")}` },
        { tip: 'To find a mixed-up word, look for letters that go together, like <b>-gue</b> in mangue or <b>-mme</b> in pomme.' }
      ],
      gen() {
        const k = R(0, 2), f = pick(FOOD), oth = shuf(FOOD.filter(x => x !== f));
        if (k === 0) return pm('What is it in French?', def(f[1], f[3]), oth.map(x => def(x[1], x[3])), `This is the ${f[2]}: ${fr(def(f[1], f[3]))}.`, pics([P(f[0])], true));
        if (k === 1) return pm(`What does ${fr(def(f[1], f[3]))} mean?`, '=the ' + f[2], oth.map(x => '=the ' + x[2]), `${fr(def(f[1], f[3]))} means "the ${f[2]}".`);
        const like = R(0, 1); return pm(`${like ? '😀' : '😖'} Which sentence fits the face?`, (like ? "J'aime " : 'Je déteste ') + def(f[1], f[3]) + '.', [(like ? 'Je déteste ' : "J'aime ") + def(f[1], f[3]) + '.'], like ? `A happy face: ${fr("J'aime")} means "I like".` : `An unhappy face: ${fr('Je déteste')} means "I hate".`, pics([P(f[0])], true));
      }
    }
  ];

  const g4exam = [];
  // Ex 1 — sums in figures and words
  [[2, '+', 3, 5, 0], [4, '+', 1, 5, 0], [18, '−', 13, 5, 1], [15, '−', 6, 9, 0]].forEach(([a, op, b, c, miss]) => g4exam.push(inp('fr-num',
    `Calculate, then write the sum in French words: <b>${a} ${op} ${miss ? '?' : b} = ${miss ? c : '?'}</b>`,
    [{ pre: miss ? 'Missing number' : 'Answer in figures', a: [String(miss ? b : c)] }, { pre: 'In French words', a: [NUM[a]], post: op }, { a: [NUM[b]], post: '=' }, { a: [NUM[c]] }],
    miss ? `We need the number that we take away from ${a} to get ${c}, and then the whole sum in French words.` : `We need the answer to ${a} ${op} ${b}, in figures and then in French words.`,
    [miss ? `${a} − ${c} = ${b}, so the missing number is ${b}. Check: ${a} − ${b} = ${c}.` : `Do the sum with numbers: ${a} ${op} ${b} = ${c}.`, `Change each number into its French word: ${a} is ${fr(NUM[a])}, ${b} is ${fr(NUM[b])}, ${c} is ${fr(NUM[c])}.`, `So: ${fr(cap(NUM[a]) + ' ' + (op === '+' ? '+' : '−') + ' ' + NUM[b] + ' = ' + NUM[c])}.`])));
  // Ex 2 — missing number in a sequence
  [['Un, deux, ……, quatre.', 'trois', '1, 2, …, 4', 3], ['Cinq, ……, sept.', 'six', '5, …, 7', 6], ['Dix-sept, dix-huit, dix-neuf, …… .', 'vingt', '17, 18, 19, …', 20], ['……, douze, treize.', 'onze', '…, 12, 13', 11]].forEach(([s, ans, digits, n]) => g4exam.push(mc('fr-num',
    `Choose the missing number: ${fr(s)}`, ['onze', 'six', 'trois', 'vingt'], ans, 'The numbers are in counting order. We need the one that is missing.',
    [`Change the French words into numbers: ${digits}.`, `The missing number is ${n}.`, `${n} in French is ${fr(ans)}.`])));
  // Ex 3 — missing letters
  [['NE', 'U', 'F', 'neuf', 9], ['H', 'UI', 'T', 'huit', 8], ['', 'U', 'N', 'un', 1], ['D', 'I', 'X', 'dix', 10]].forEach(([pre, a, post, word, n]) => g4exam.push(inp('fr-num',
    `Complete the number word with the missing letter${a.length > 1 ? 's' : ''}: <b>${pre}${'_'.repeat(a.length)}${post}</b>`, [{ pre, a: [a], post, tiny: 1 }],
    'We need the letters that are missing from a French number word.', [`Think of the French numbers. Which one ${pre ? 'starts with ' + pre + ' and ' : ''}ends with ${post}?`, `It is ${fr(word)}, the number ${n}.`, `The missing letter${a.length > 1 ? 's are' : ' is'} <b>${a}</b>: ${word.toUpperCase()}.`])));
  // Ex 4 — digit → word
  [[15, 'quinze', 'quatorze', 14], [7, 'sept', 'huit', 8], [5, 'cinq', 'huit', 8], [11, 'onze', 'huit', 8]].forEach(([n, ok, bad, bn]) => g4exam.push(mc('fr-num',
    `Choose the correct answer: <b>${n} = ?</b>`, [ok, bad], ok, `We need the French word for ${n}.`, [`${fr(bad)} is ${bn}, so it is not the answer.`, `${n} is ${fr(ok)}.`])));
  // Ex 5 — word → digit
  [['trois', '3', '4', 'quatre'], ['quatre', '4', '6', 'six']].forEach(([w, ok, bad, bw]) => g4exam.push({ k: 'fr-num', t: 'mcq', q: `Choose the correct number: <b>?</b> = ${fr(w)}`, opts: [ok, bad], a: 0, ex: `${fr(w)} is ${ok}.`, sol: { ask: `We need the number for the French word ${fr(w)}.`, steps: [`${bad} is ${fr(bw)}, so it is not the answer.`, `${fr(w)} is ${ok}.`] } }));
  // Ex 6 — the two questions
  g4exam.push(mc('fr-cest', `Choose the correct answer: ${fr("Qu'est-ce que c'est ?")}`, ["C'est une chaise.", "C'est M. Lavigne."], "C'est une chaise.", `${fr("Qu'est-ce que c'est ?")} means "What is it?". We need the answer that names a thing.`, ['"What is it?" asks about a <b>thing</b>, not a person.', `${fr('M. Lavigne')} is a person (Mr Lavigne). A chair is a thing.`, `So the answer is ${fr("C'est une chaise.")} (It is a chair.)`], pics([P('🪑')], true)));
  g4exam.push(mc('fr-cest', `Choose the correct answer: ${fr('Qui est-ce ?')}`, ['Ce sont des garçons.', 'Ce sont des chaises.'], 'Ce sont des garçons.', `${fr('Qui est-ce ?')} means "Who is it?". We need the answer that names people.`, ['"Who is it?" asks about <b>people</b>, not things.', `${fr('des chaises')} are chairs (things). ${fr('des garçons')} are boys (people).`, `So the answer is ${fr('Ce sont des garçons.')} (They are boys.)`], pics([P('👦'), P('👦')], true)));
  // Ex 7 — c'est / ce sont
  [['un ballon', 0, '⚽', 1], ['des trousses', 1, 'svg:case', 2], ['une gomme', 0, 'svg:eraser', 1], ['des stylos', 1, '🖊️', 3]].forEach(([w, pl, pic, n]) => g4exam.push(mc('fr-cest',
    `Complete with ${fr("c'est")} or ${fr('ce sont')}: …… ${fr(w)}.`, ["C'est", 'Ce sont'], pl ? 'Ce sont' : "C'est", 'We must decide: is it one thing or many things?',
    [`Look at the little word: ${fr(w.split(' ')[0])}.`, pl ? `${fr('des')} means "some", so there are many.` : `${fr(w.split(' ')[0])} means "a", so there is only one.`, pl ? `For many things we say ${fr('Ce sont')}: ${fr('Ce sont ' + w + '.')}` : `For one thing we say ${fr("C'est")}: ${fr("C'est " + w + '.')}`], pics(Array(n).fill(P(pic)), true))));
  // Ex 8 — un / une / des
  [["C'est", 'cartable', 'un', 'masculine', '🎒', 1], ["C'est", 'trousse', 'une', 'feminine', 'svg:case', 1], ['Ce sont', 'tables', 'des', '', 'svg:table', 2]].forEach(([st, w, a, g, pic, n]) => g4exam.push(mc('fr-indef',
    `Complete with ${fr('un')}, ${fr('une')} or ${fr('des')}: ${fr(st)} …… ${fr(w)}.`, ['un', 'une', 'des'], a, 'We need the right little word for "a" or "some".',
    a === 'des' ? [`${fr('Ce sont')} tells us there are many.`, `${fr('tables')} ends with s, so it is plural.`, `For many things we use ${fr('des')}: ${fr('Ce sont des tables.')}`] : [`${fr("C'est")} tells us there is only one.`, `${fr(w)} is a ${g} word.`, `For one ${g} word we use ${fr(a)}: ${fr("C'est " + a + ' ' + w + '.')}`], pics(Array(n).fill(P(pic)), true))));
  // Ex 9 — plural with des
  [['Un livre', 'des livres', '📚'], ['Une gomme', 'des gommes', 'svg:eraser']].forEach(([one, many, pic]) => g4exam.push(inp('fr-indef',
    `Put in the plural: ${fr(one)} → ?`, [[many]], 'We need to change "one" into "many".', [`Change ${fr(one.split(' ')[0].toLowerCase())} to ${fr('des')}.`, `Add <b>s</b> to the end of the word: ${fr(many.split(' ')[1])}.`, `So the plural is ${fr(many)}.`], pics([P(pic), P(pic)], true))));
  // Ex 10 — classify
  [['une trousse', 0, 'svg:case'], ['des livres', 0, '📚'], ['des cahiers', 0, '📓'], ['un crayon', 1, '✏️'], ['un stylo', 1, '🖊️'], ['une gomme', 1, 'svg:eraser']].forEach(([w, inCase, pic]) => g4exam.push(mc('fr-school',
    `Classify: where do we put ${fr(w)}?`, ['Dans un cartable', 'Dans une trousse'], inCase ? 'Dans une trousse' : 'Dans un cartable', `${fr('Dans un cartable')} means "in a school bag". ${fr('Dans une trousse')} means "in a pencil case". We must choose the right place.`,
    [`${fr(w)} means "${{ 'une trousse': 'a pencil case', 'des livres': 'some books', 'des cahiers': 'some notebooks', 'un crayon': 'a pencil', 'un stylo': 'a pen', 'une gomme': 'an eraser' }[w]}".`, inCase ? 'It is a small thing for writing. It fits in a pencil case.' : 'It is too big for a pencil case.', inCase ? `So it goes ${fr('dans une trousse')}.` : `So it goes ${fr('dans un cartable')}.`], pics([P(pic)], true))));
  // Ex 11 — correct the spelling
  [["L'fraise", 'la fraise', 'les fraises', [`${fr('fraise')} starts with <b>f</b>, which is not a vowel, so we cannot use ${fr("l'")}.`, 'There is no s at the end, so it is only one strawberry.', `${fr('fraise')} is feminine, so the answer is ${fr('la fraise')}.`], '🍓'],
   ['Je aime', "j'aime", "je'aime", [`${fr('aime')} starts with the vowel <b>a</b>.`, `Before a vowel, ${fr('je')} loses its e and takes an apostrophe.`, `So the answer is ${fr("j'aime")} (I like).`], '😀'],
   ['La orange', "l'orange", 'le orange', [`${fr('orange')} starts with the vowel <b>o</b>.`, `Before a vowel, ${fr('la')} and ${fr('le')} both become ${fr("l'")}.`, `So the answer is ${fr("l'orange")}.`], '🍊'],
   ['Le ananas', "l'ananas", 'la ananas', [`${fr('ananas')} starts with the vowel <b>a</b>.`, `Before a vowel, ${fr('le')} and ${fr('la')} both become ${fr("l'")}.`, `So the answer is ${fr("l'ananas")}.`], '🍍']].forEach(([bad, ok, other, steps, pic]) => g4exam.push(mc('fr-def',
    `Correct the spelling: ${fr(bad)}`, [ok, other], ok, 'The words are written the wrong way. We must choose the correct spelling.', steps, pics([P(pic)], true))));
  // Ex 12 — plural with les
  [['Le kiwi', 'les kiwis', '🥝'], ['Le citron', 'les citrons', '🍋'], ['La banane', 'les bananes', '🍌'], ['La bouteille', 'les bouteilles', 'svg:bottle']].forEach(([one, many, pic]) => g4exam.push(inp('fr-def',
    `Put in the plural: ${fr(one)} → ?`, [[many]], 'We need to change "the one" into "the many".', [`Change ${fr(one.split(' ')[0].toLowerCase())} to ${fr('les')}.`, `Add <b>s</b> to the end of the word: ${fr(many.split(' ')[1])}.`, `So the plural is ${fr(many)}.`], pics([P(pic), P(pic)], true))));
  // Ex 13 — unscramble
  [['M – a – n – g – e – u', 'mangue', 'mango', '🥭', 'It starts with M and ends with the letters -gue.'], ['C – e – r – i – e – s', 'cerise', 'cherry', '🍒', 'It starts with C and ends with -ise.'], ['P – o – e – m – m', 'pomme', 'apple', '🍎', 'It starts with P and has a double m.']].forEach(([mix, w, en, pic, hint]) => g4exam.push(inp('fr-food',
    `Find the word: <b>${mix}</b>`, [[w]], 'The letters of a fruit are mixed up. We must put them in the right order.', ['The first letter (the capital) starts the word.', hint, `The fruit is ${fr(w)} (${en}).`], pics([P(pic)], true))));
  // Ex 14 — classify the articles
  ['le', 'la', "l'", 'les', 'un', 'une', 'des'].forEach(a => { const d = ['le', 'la', "l'", 'les'].includes(a); g4exam.push({ k: 'fr-def', t: 'mcq', q: `Classify the article: ${fr(a)}`, opts: [`${fr('Article défini')} (definite)`, `${fr('Article indéfini')} (indefinite)`], a: d ? 0 : 1, ex: d ? `${fr(a)} means "the", so it is a definite article.` : `${fr(a)} means "${a === 'des' ? 'some' : 'a'}", so it is an indefinite article.`, sol: { ask: 'There are two families of articles. We must put this one in the right family.', steps: [`Definite articles mean "the": ${fr('le')}, ${fr('la')}, ${fr("l'")}, ${fr('les')}.`, `Indefinite articles mean "a" or "some": ${fr('un')}, ${fr('une')}, ${fr('des')}.`, d ? `${fr(a)} means "the", so it is a definite article (${fr('article défini')}).` : `${fr(a)} means "${a === 'des' ? 'some' : 'a'}", so it is an indefinite article (${fr('article indéfini')}).`] } }); });
  // Ex 15 — le / la / l' / les
  [['stylo', 'le', '🖊️', 1, ['There is no s at the end, so it is only one.', `${fr('stylo')} starts with <b>s</b>, not a vowel.`, `${fr('stylo')} is masculine, so we use ${fr('le')}: ${fr('le stylo')}.`]],
   ['pomme', 'la', '🍎', 1, ['There is no s at the end, so it is only one.', `${fr('pomme')} starts with <b>p</b>, not a vowel.`, `${fr('pomme')} is feminine, so we use ${fr('la')}: ${fr('la pomme')}.`]],
   ['orange', "l'", '🍊', 1, ['There is no s at the end, so it is only one.', `${fr('orange')} starts with the vowel <b>o</b>.`, `Before a vowel we use ${fr("l'")}: ${fr("l'orange")}.`]],
   ['mangues', 'les', '🥭', 2, [`${fr('mangues')} ends with <b>s</b>.`, 'So there are many mangoes.', `For many we use ${fr('les')}: ${fr('les mangues')}.`]]].forEach(([w, a, pic, n, steps]) => g4exam.push(mc('fr-def',
    `Complete with ${fr('le')}, ${fr('la')}, ${fr("l'")} or ${fr('les')}: …… ${fr(w)}`, ['le', 'la', "l'", 'les'], a, 'We need the right word for "the".', steps, pics(Array(n).fill(P(pic)), true))));
  // Ex 16 — un / une / des with vegetables
  [['Voilà', 'poivron rouge', 'un', '🫑', 1, [`${fr('Voilà')} means "Here is".`, `${fr('poivron')} has no s, so it is only one. It is a masculine word.`, `So we use ${fr('un')}: ${fr('Voilà un poivron rouge.')} (Here is a red pepper.)`]],
   ["C'est", 'tomate', 'une', '🍅', 1, [`${fr("C'est")} tells us there is only one.`, `${fr('tomate')} is a feminine word.`, `So we use ${fr('une')}: ${fr("C'est une tomate.")}`]],
   ['Voilà', 'haricots verts', 'des', '🥗', 1, [`${fr('haricots verts')} means "green beans".`, 'Both words end with s, so there are many.', `For many we use ${fr('des')}: ${fr('Voilà des haricots verts.')}`]]].forEach(([st, w, a, pic, n, steps]) => g4exam.push(mc('fr-indef',
    `Complete with ${fr('un')}, ${fr('une')} or ${fr('des')}: ${fr(st)} …… ${fr(w)}.`, ['un', 'une', 'des'], a, 'We need the right little word for "a" or "some".', steps, a === 'des' ? undefined : pics(Array(n).fill(P(pic)), true))));
  // Ex 17 — definite articles after j'aime / je déteste
  [['Je déteste', 'petits pois', 'les', [`${fr('Je déteste')} means "I hate".`, `${fr('petits pois')} (peas) is plural: ${fr('petits')} ends with s.`, `For many we use ${fr('les')}: ${fr('Je déteste les petits pois.')}`]],
   ["J'aime", 'banane', 'la', [`${fr("J'aime")} means "I like".`, `${fr('banane')} starts with b (not a vowel) and it is feminine.`, `So we use ${fr('la')}: ${fr("J'aime la banane.")}`]],
   ["J'aime", 'citron', 'le', [`${fr("J'aime")} means "I like".`, `${fr('citron')} starts with c (not a vowel) and it is masculine.`, `So we use ${fr('le')}: ${fr("J'aime le citron.")}`]],
   ['Je déteste', 'aubergine', "l'", [`${fr('Je déteste')} means "I hate".`, `${fr('aubergine')} starts with the vowel <b>a</b>.`, `Before a vowel we use ${fr("l'")}: ${fr("Je déteste l'aubergine.")}`]]].forEach(([st, w, a, steps]) => g4exam.push(mc('fr-def',
    `Complete with ${fr('les')}, ${fr('la')}, ${fr('le')} or ${fr("l'")}: ${fr(st)} …… ${fr(w)}.`, ['les', 'la', 'le', "l'"], a, 'We need the right word for "the".', steps, pics([P(/aime/.test(st) ? '😀' : '😖')], true))));
  // Ex 18 — complete with the right words (pictures added so that each one has a single answer)
  [['Ce sont', 'des tomates', '🍅', 3, 'tomatoes'], ["C'est", 'un oignon', '🧅', 1, 'an onion'], ["C'est", 'un citron', '🍋', 1, 'a lemon'], ['Ce sont', 'des concombres', '🥒', 3, 'cucumbers']].forEach(([st, w, pic, n, en]) => g4exam.push(mc('fr-food',
    `Look at the picture and complete: ${fr(st)} …… .`, ['des tomates', 'un oignon', 'un citron', 'des concombres'], w, 'We must choose the words that match the picture and the start of the sentence.',
    [st === "C'est" ? `${fr("C'est")} is for one thing, so the answer starts with ${fr('un')}.` : `${fr('Ce sont')} is for many things, so the answer starts with ${fr('des')}.`, `The picture shows ${en}.`, `So the answer is ${fr(st + ' ' + w + '.')}`], pics(Array(n).fill(P(pic)), true))));

  /* ═════════════════════════ GRADE 6 ═════════════════════════ */
  const TEXT = { kind: 'text', title: 'Le dimanche de Marie', html: "Aujourd'hui, c'est dimanche. Marie va au zoo avec ses amis. Il y a beaucoup d'animaux dans le zoo. Marie regarde un grand éléphant, un petit singe et un tigre. Le singe est très drôle. Ensuite, les amis mangent une pizza et du popcorn. Ils rentrent à la maison. C'est formidable !" };
  const CLOTHES = [['👗', 'une robe', 'a dress'], ['svg:skirt', 'une jupe', 'a skirt'], ['👖', 'un pantalon', 'trousers'], ['👕', 'un tee-shirt', 'a T-shirt'], ['🧥', 'un manteau', 'a coat'], ['👔', 'une cravate', 'a tie'], ['🧣', 'une écharpe', 'a scarf']];
  const ANIMALS = [['🦁', 'le lion', 'the lion'], ['🐄', 'la vache', 'the cow'], ['🐘', "l'éléphant", 'the elephant'], ['🐒', 'le singe', 'the monkey'], ['🐅', 'le tigre', 'the tiger']];
  const WEATHER = [['☀️🥵', 'Il fait chaud.', 'It is hot.'], ['🥶', 'Il fait froid.', 'It is cold.'], ['❄️⛄', 'Il neige.', 'It is snowing.'], ['🌞', 'Le soleil brille.', 'The sun is shining.'], ['🌬️', 'Il fait du vent.', 'It is windy.'], ['🌈', 'Il fait beau.', 'The weather is nice.']];
  const SEASONS = [['🌸', 'au printemps', 'in spring', 'Il fait beau et les oiseaux chantent'], ['🏖️', 'en été', 'in summer', 'Il fait très chaud'], ['🍂', 'en automne', 'in autumn', 'Les feuilles tombent'], ['⛄', 'en hiver', 'in winter', 'Il neige et il fait froid']];
  const SUBJ = [['je', 0], ['tu', 1], ['il', 2], ['elle', 2], ['nous', 3], ['vous', 4], ['ils', 5], ['elles', 5]];
  const ER = ['e', 'es', 'e', 'ons', 'ez', 'ent'], IR = ['is', 'is', 'it', 'issons', 'issez', 'issent'], FAIRE = ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'];
  const VERBS = [['habiter', 'habit', ER, 'à Paris', 'to live'], ['arriver', 'arriv', ER, "à l'école", 'to arrive'], ['parler', 'parl', ER, 'français', 'to speak'], ['regarder', 'regard', ER, 'un tigre', 'to look at'], ['porter', 'port', ER, 'un manteau', 'to wear'], ['finir', 'fin', IR, 'le livre', 'to finish'], ['choisir', 'chois', IR, 'une robe', 'to choose']];
  const POSS = { je: ['mon', 'ma', 'mes', 'my'], tu: ['ton', 'ta', 'tes', 'your'], il: ['son', 'sa', 'ses', 'his / her'], nous: ['notre', 'notre', 'nos', 'our'], vous: ['votre', 'votre', 'vos', 'your'], ils: ['leur', 'leur', 'leurs', 'their'] };
  const AIMER = { je: "J'aime", tu: 'Tu aimes', il: 'Il aime', nous: 'Nous aimons', vous: 'Vous aimez', ils: 'Ils aiment' };
  const NOUNS = [['frère', 0, 'brother'], ['sœur', 1, 'sister'], ['parents', 2, 'parents'], ['livre', 0, 'book'], ['jupe', 1, 'skirt'], ['amis', 2, 'friends'], ['professeur', 0, 'teacher'], ['maison', 1, 'house'], ['grands-parents', 2, 'grandparents'], ['pantalon', 0, 'trousers']];
  const SENT = [['Je vais au zoo avec mes amis.', 'I go to the zoo with my friends.'], ['Il fait froid, alors je porte un manteau.', 'It is cold, so I wear a coat.'], ['Nous regardons un petit singe.', 'We look at a small monkey.'], ['Marie mange une pizza avec ses amis.', 'Marie eats a pizza with her friends.'], ['Tu fais une promenade en été.', 'You go for a walk in summer.'], ['Les enfants finissent leurs devoirs.', 'The children finish their homework.']];

  const g6lessons = [
    {
      id: 'fr6-read', icon: '📖', title: 'Reading: Le dimanche de Marie', intro: 'Understand a short text and its questions.',
      blocks: [
        { h: 'Read the text', p: 'Read slowly. Tap any French word to hear it.' },
        { v: TEXT },
        { h: 'What it means', p: 'Today is Sunday. Marie goes to the zoo with her friends. There are many animals in the zoo. Marie looks at a big elephant, a small monkey and a tiger. The monkey is very funny. Then the friends eat a pizza and some popcorn. They go back home. It is great!' },
        { h: 'Question words', p: `${fr('Où')} = Where • ${fr('Qui')} = Who • ${fr('Avec qui')} = With whom<br>${fr('Quel')} = Which • ${fr('Comment')} = How (what is it like?) • ${fr("Qu'est-ce que")} = What` },
        { h: 'Useful words', p: `${fr("aujourd'hui")} = today • ${fr('beaucoup de')} = many • ${fr('regarde')} = looks at • ${fr('drôle')} = funny<br>${fr('ensuite')} = then • ${fr('mangent')} = eat • ${fr('rentrent')} = go back • ${fr('formidable')} = great` },
        { tip: 'Find the question word first. Then look for the sentence in the text that has the same words as the question.' }
      ],
      gen() {
        const QW = [['Où', 'Where'], ['Qui', 'Who'], ['Avec qui', 'With whom'], ['Quel', 'Which'], ['Comment', 'How'], ["Qu'est-ce que", 'What']], W = [["aujourd'hui", 'today'], ['dimanche', 'Sunday'], ['drôle', 'funny'], ['formidable', 'great'], ['ensuite', 'then'], ['beaucoup', 'many']];
        const list = R(0, 1) ? QW : W, x = pick(list);
        return pm(`What does ${fr(x[0])} mean?`, '=' + x[1], list.filter(y => y !== x).map(y => '=' + y[1]), `${fr(x[0])} means "${x[1]}".`);
      }
    },
    {
      id: 'fr6-clothes', icon: '👕', title: 'Clothes', intro: 'Name what you wear.',
      blocks: [
        { h: 'Les vêtements', p: `${fr('Les vêtements')} means "clothes". Tap a word to hear it.` },
        { v: pics(CLOTHES.map(c => P(c[0], c[1], c[2]))) },
        { h: 'What is it?', p: `${fr("Qu'est-ce que c'est ?")} = What is it? → ${fr("C'est une jupe.")} = It is a skirt.` },
        { h: 'I wear…', p: `${fr('porter')} = to wear. ${fr('Je porte un tee-shirt.')} = I wear a T-shirt. ${fr('Tu portes une jupe.')} = You wear a skirt.` },
        { tip: `${fr('une robe')} is a whole dress. ${fr('une jupe')} is only the bottom part: a skirt.` }
      ],
      gen() {
        const c = pick(CLOTHES), oth = shuf(CLOTHES.filter(x => x !== c));
        return R(0, 1) ? pm(`${fr("Qu'est-ce que c'est ?")}`, c[1], oth.map(x => x[1]), `This is ${c[2]}: ${fr(c[1])}.`, pics([P(c[0])], true)) : pm(`What does ${fr(c[1])} mean?`, '=' + c[2], oth.map(x => '=' + x[2]), `${fr(c[1])} means "${c[2]}".`);
      }
    },
    {
      id: 'fr6-verbs', icon: '⚙️', title: 'Present tense: -er and -ir verbs', intro: 'Change the ending to match who is doing it.',
      blocks: [
        { h: 'How it works', p: 'Take off the last two letters of the verb. Then add the ending that matches the person.' },
        { h: '-er verbs', p: `${fr('habiter')} (to live): ${fr("j'habite")} • ${fr('tu habites')} • ${fr('il habite')} • ${fr('elle habite')}<br>${fr('nous habitons')} • ${fr('vous habitez')} • ${fr('ils habitent')} • ${fr('elles habitent')}<br>Endings: <b>-e, -es, -e, -ons, -ez, -ent</b>` },
        { h: '-ir verbs', p: `${fr('finir')} (to finish): ${fr('je finis')} • ${fr('tu finis')} • ${fr('il finit')} • ${fr('elle finit')}<br>${fr('nous finissons')} • ${fr('vous finissez')} • ${fr('ils finissent')} • ${fr('elles finissent')}<br>Endings: <b>-is, -is, -it, -issons, -issez, -issent</b>` },
        { h: 'Names and nouns', p: `A name like ${fr('Manuel')} is the same as ${fr('il')}. ${fr('Les enfants')} (the children) is the same as ${fr('ils')}.` },
        { tip: `${fr('nous')} always ends in <b>-ons</b>. ${fr('vous')} always ends in <b>-ez</b>. ${fr('ils')} and ${fr('elles')} always end in <b>-ent</b>.` }
      ],
      gen() {
        const v = pick(VERBS), s = pick(SUBJ), right = v[1] + v[2][s[1]], subj = s[0] === 'je' && vowel(right) ? "J'" : cap(s[0]) + ' ';
        const wrong = shuf(v[2].map(e => v[1] + e).filter(x => x !== right));
        return pm(`${fr(subj.trim())} …… ${fr(v[3] + '.')} <small>(${v[0]} = ${v[4]})</small>`, right, wrong, `With ${fr(s[0])}, a verb like ${fr(v[0])} ends in <b>-${v[2][s[1]]}</b>: ${fr(subj + right)}.`);
      }
    },
    {
      id: 'fr6-animals', icon: '🦁', title: 'Animals at the zoo', intro: 'Name the animals and describe them.',
      blocks: [
        { h: 'Les animaux', p: `${fr('Les animaux')} means "animals". Tap a word to hear it.` },
        { v: pics(ANIMALS.map(a => P(a[0], a[1], a[2]))) },
        { h: 'Describing', p: `${fr('grand')} = big • ${fr('petit')} = small • ${fr('drôle')} = funny • ${fr('laid')} = ugly<br>${fr('un grand éléphant')} = a big elephant. ${fr('un petit singe')} = a small monkey.` },
        { tip: `${fr("l'éléphant")} starts with a vowel, so we write ${fr("l'")} and not "le".` }
      ],
      gen() {
        const a = pick(ANIMALS), oth = shuf(ANIMALS.filter(x => x !== a)), ADJ = [['grand', 'big'], ['petit', 'small'], ['drôle', 'funny'], ['laid', 'ugly']];
        if (R(0, 2)) return pm('Which animal is it?', a[1], oth.map(x => x[1]), `This is ${a[2]}: ${fr(a[1])}.`, pics([P(a[0])], true));
        const j = pick(ADJ); return pm(`What does ${fr(j[0])} mean?`, '=' + j[1], ADJ.filter(x => x !== j).map(x => '=' + x[1]), `${fr(j[0])} means "${j[1]}".`);
      }
    },
    {
      id: 'fr6-poss', icon: '🤝', title: 'Possessive adjectives', intro: 'Say whose it is: my, your, his, her, our, their.',
      blocks: [
        { h: 'The table', p: `<b>my</b>: ${fr('mon')} / ${fr('ma')} / ${fr('mes')}<br><b>your</b>: ${fr('ton')} / ${fr('ta')} / ${fr('tes')}<br><b>his or her</b>: ${fr('son')} / ${fr('sa')} / ${fr('ses')}<br><b>our</b>: ${fr('notre')} / ${fr('nos')}<br><b>your</b> (many people): ${fr('votre')} / ${fr('vos')}<br><b>their</b>: ${fr('leur')} / ${fr('leurs')}` },
        { h: 'Which one?', p: `Look at the <b>thing</b>, not the owner.<br>Masculine thing → ${fr('mon')}: ${fr('mon anniversaire')} (my birthday)<br>Feminine thing → ${fr('ma')}: ${fr('ma jupe')} (my skirt)<br>Many things → ${fr('mes')}: ${fr('mes amis')} (my friends)` },
        { h: 'Our and their', p: `One thing → ${fr('notre')}, ${fr('leur')}: ${fr('leur professeur')} (their teacher).<br>Many things → ${fr('nos')}, ${fr('leurs')}: ${fr('nos grands-parents')} (our grandparents).` },
        { tip: `Step 1: who is the owner? (${fr('je')}, ${fr('tu')}, ${fr('nous')}…) Step 2: is the thing masculine, feminine or plural?` }
      ],
      gen() {
        const o = pick(Object.keys(POSS)), n = pick(NOUNS), right = POSS[o][n[1]], forms = POSS[o].slice(0, 3);
        const wrong = forms.filter(x => x !== right).concat(shuf(['mon', 'ta', 'ses', 'nos', 'leur'])).filter(x => x !== right);
        return pm(`${fr(AIMER[o])} …… ${fr(n[0] + '.')} <small>(${POSS[o][3]} ${n[2]})</small>`, right, wrong.slice(0, 2), `The owner is ${fr(o)} (${POSS[o][3]}). ${fr(n[0])} is ${['masculine', 'feminine', 'plural'][n[1]]}, so we use ${fr(right)}.`);
      }
    },
    {
      id: 'fr6-weather', icon: '🌦️', title: 'Weather & seasons', intro: 'Say what the weather is like in each season.',
      blocks: [
        { h: 'Le temps', p: `${fr('Quel temps fait-il ?')} = What is the weather like? Tap a sentence to hear it.` },
        { v: pics(WEATHER.map(w => P(w[0], w[1], w[2]))) },
        { h: 'Les saisons', p: 'There are four seasons. Three use <b>en</b> and one uses <b>au</b>.' },
        { v: pics(SEASONS.map(s => P(s[0], s[1], s[2]))) },
        { h: 'In sentences', p: `${fr('Les feuilles tombent en automne.')} = The leaves fall in autumn.<br>${fr('Les oiseaux chantent au printemps.')} = The birds sing in spring.` },
        { tip: `Only spring is different: ${fr('au printemps')}. The others take ${fr('en')}: ${fr('en été')}, ${fr('en automne')}, ${fr('en hiver')}.` }
      ],
      gen() {
        const k = R(0, 2);
        if (k === 0) { const w = pick(WEATHER); return pm(`${fr('Quel temps fait-il ?')}`, w[1], shuf(WEATHER.filter(x => x !== w)).map(x => x[1]), `The picture shows: ${w[2]} In French: ${fr(w[1])}`, pics([P(w[0])], true)); }
        if (k === 1) { const w = pick(WEATHER); return pm(`What does ${fr(w[1])} mean?`, '=' + w[2], WEATHER.filter(x => x !== w).map(x => '=' + x[2]), `${fr(w[1])} means "${w[2]}"`); }
        const s = pick(SEASONS); return pm(`${fr(s[3])} ……`, s[1], SEASONS.filter(x => x !== s).map(x => x[1]), `This happens ${s[2]}: ${fr(s[1])}.`, pics([P(s[0])], true));
      }
    },
    {
      id: 'fr6-faire', icon: '🏊', title: 'Expressions with faire', intro: 'The verb faire: to do, to make.',
      blocks: [
        { h: 'The verb faire', p: `${fr('je fais')} • ${fr('tu fais')} • ${fr('il fait')} • ${fr('elle fait')}<br>${fr('nous faisons')} • ${fr('vous faites')} • ${fr('ils font')} • ${fr('elles font')}<br>It is an <b>irregular</b> verb, so we learn it by heart.` },
        { v: pics([P('🧺', 'faire un pique-nique', 'to have a picnic'), P('🏊', 'faire de la natation', 'to go swimming'), P('🚶', 'faire une promenade', 'to go for a walk'), P('🌬️', 'Il fait du vent.', 'It is windy.')]) },
        { h: 'Weather uses faire', p: `For the weather we always say ${fr('il fait')}: ${fr('Il fait chaud.')} ${fr('Il fait froid.')} ${fr('Il fait du vent.')}` },
        { tip: `${fr('je')} and ${fr('tu')} are the same: ${fr('fais')}. ${fr('ils')} is short and special: ${fr('font')}.` }
      ],
      gen() {
        const s = pick(SUBJ), right = FAIRE[s[1]], e = pick(['un pique-nique', 'de la natation', 'une promenade', 'du sport']);
        return pm(`${fr(cap(s[0]))} …… ${fr(e + '.')}`, right, shuf(['fais', 'fait', 'faisons', 'faites', 'font'].filter(x => x !== right)), `With ${fr(s[0])}, the verb ${fr('faire')} is ${fr(right)}: ${fr(cap(s[0]) + ' ' + right + ' ' + e + '.')}`);
      }
    },
    {
      id: 'fr6-order', icon: '🧩', title: 'Building sentences', intro: 'Put the words in the right order.',
      blocks: [
        { h: 'The French sentence', p: `Most sentences go: <b>who</b> + <b>verb</b> + <b>the rest</b>.<br>${fr('Je')} + ${fr('vais')} + ${fr('au zoo avec mes amis.')}` },
        { h: 'Where to start', p: `The word with a <b>capital letter</b> comes first. A time phrase can start the sentence, followed by a comma: ${fr("Un dimanche d'été, je vais au zoo.")}` },
        { h: 'Joining two ideas', p: `${fr('et')} = and • ${fr('alors')} = so<br>${fr('Il fait chaud, alors je porte un tee-shirt.')} = It is hot, so I wear a T-shirt.` },
        { h: 'Little words stay with their noun', p: `${fr('un grand éléphant')} • ${fr('une pizza')} • ${fr('mes amis')} • ${fr('au zoo')}` },
        { tip: 'Find the verb, then ask: who does it? Put the "who" just before the verb.' }
      ],
      gen() {
        const s = pick(SENT), words = s[0].replace(/\.$/, '').split(' '); const wr = []; let g = 0;
        if (!/^(Marie)$/.test(words[0])) words[0] = words[0].toLowerCase();
        while (wr.length < 2 && g++ < 40) { const x = cap(shuf(words).join(' ')) + '.'; if (x !== s[0] && !wr.includes(x)) wr.push(x); }
        return pm(`Which sentence is in the right order? <small>(${s[1]})</small>`, s[0], wr, `The right order is: ${fr(s[0])}`);
      }
    }
  ];

  const g6exam = [];
  const rd = (q, opts, ok, ask, steps) => g6exam.push(mc('fr6-read', `Read the text, then answer: ${fr(q)}`, opts, ok, ask, steps, TEXT));
  rd('Où va Marie ?', ["à l'école", 'au zoo', 'au cinéma'], 'au zoo', `${fr('Où')} means "Where". The question asks: Where does Marie go?`, [`Find the sentence with ${fr('va')} (goes) in the text.`, `The text says: ${fr('Marie va au zoo avec ses amis.')}`, `So Marie goes ${fr('au zoo')} (to the zoo).`]);
  rd('Avec qui va-t-elle au zoo ?', ['avec son frère', 'avec ses parents', 'avec ses amis'], 'avec ses amis', `${fr('Avec qui')} means "With whom". The question asks: Who does she go to the zoo with?`, [`Look for the word ${fr('avec')} (with) in the text.`, `The text says: ${fr('Marie va au zoo avec ses amis.')}`, `So she goes ${fr('avec ses amis')} (with her friends).`]);
  rd('Quel animal est très drôle ?', ['le singe', 'le tigre', "l'éléphant"], 'le singe', `${fr('Quel animal')} means "Which animal". ${fr('très drôle')} means "very funny".`, [`Look for the word ${fr('drôle')} in the text.`, `The text says: ${fr('Le singe est très drôle.')}`, `So the funny animal is ${fr('le singe')} (the monkey).`]);
  rd("Comment est l'éléphant ?", ['petit', 'grand', 'laid'], 'grand', `${fr('Comment est')} means "What is … like?". The question asks us to describe the elephant.`, [`Look for the word ${fr('éléphant')} in the text.`, `The text says: ${fr('un grand éléphant')}. The small one is the monkey: ${fr('un petit singe')}.`, `So the elephant is ${fr('grand')} (big).`]);
  rd("Qu'est-ce que les amis mangent ?", ['du poisson', 'un burger', 'une pizza et du popcorn'], 'une pizza et du popcorn', `${fr("Qu'est-ce que")} means "What". ${fr('mangent')} means "eat". The question asks: What do the friends eat?`, [`Look for the word ${fr('mangent')} in the text.`, `The text says: ${fr('les amis mangent une pizza et du popcorn.')}`, `So they eat ${fr('une pizza et du popcorn')}.`]);
  // 3 — clothes
  [['svg:skirt', ['une robe', 'une jupe', 'un pantalon'], 'une jupe', 'a skirt', `${fr('une robe')} is a dress and ${fr('un pantalon')} is trousers.`], ['👖', ['un pantalon', 'une jupe', 'un tee-shirt'], 'un pantalon', 'trousers', `${fr('une jupe')} is a skirt and ${fr('un tee-shirt')} is a T-shirt.`], ['👕', ['un manteau', 'une cravate', 'un tee-shirt'], 'un tee-shirt', 'a T-shirt', `${fr('un manteau')} is a coat and ${fr('une cravate')} is a tie.`], ['👔', ['une cravate', 'une écharpe', 'une robe'], 'une cravate', 'a tie', `${fr('une écharpe')} is a scarf and ${fr('une robe')} is a dress.`]].forEach(([pic, opts, ok, en, others]) => g6exam.push(mc('fr6-clothes',
    `${fr("Qu'est-ce que c'est ?")} Tick the correct word.`, opts, ok, `${fr("Qu'est-ce que c'est ?")} means "What is it?". We must name the piece of clothing in the picture.`, [`The picture shows ${en}.`, others, `So the answer is ${fr(ok)}.`], pics([P(pic)], true))));
  // 4 — present tense
  [['Elle', 'à Delhi.', ['habites', 'habite', 'habitent'], 'habite', 'habiter', `${fr('habiter')} is an -er verb. The endings are -e, -es, -e, -ons, -ez, -ent.`, `With ${fr('elle')} the ending is <b>-e</b>.`],
   ['Nous', "à l'aéroport.", ['arrivez', 'arrivent', 'arrivons'], 'arrivons', 'arriver', `${fr('arriver')} is an -er verb. The endings are -e, -es, -e, -ons, -ez, -ent.`, `With ${fr('nous')} the ending is always <b>-ons</b>.`],
   ['Manuel', 'un gilet brun.', ['choisis', 'choisit', 'choisissent'], 'choisit', 'choisir', `${fr('choisir')} is an -ir verb. The endings are -is, -is, -it, -issons, -issez, -issent.`, `${fr('Manuel')} is one boy, the same as ${fr('il')}. With ${fr('il')} the ending is <b>-it</b>.`],
   ['Les enfants', 'leurs devoirs.', ['finissent', 'finit', 'finissons'], 'finissent', 'finir', `${fr('finir')} is an -ir verb. The endings are -is, -is, -it, -issons, -issez, -issent.`, `${fr('Les enfants')} (the children) are many, the same as ${fr('ils')}. With ${fr('ils')} the ending is <b>-issent</b>.`]].forEach(([s, rest, opts, ok, verb, s1, s2]) => g6exam.push(mc('fr6-verbs',
    `Conjugate in the present tense: ${fr(s)} …… ${fr(rest)}`, opts, ok, `We must choose the form of ${fr(verb)} that matches the subject ${fr(s)}.`, [s1, s2, `So the answer is ${fr(s + ' ' + ok + ' ' + rest)}`])));
  // 5 — animals
  [['🦁', 'le lion', 'a lion'], ['🐄', 'la vache', 'a cow'], ['🐘', "l'éléphant", 'an elephant'], ['🐒', 'le singe', 'a monkey']].forEach(([pic, ok, en]) => g6exam.push(mc('fr6-animals',
    'Identify the animal. Choose its name from the word bank.', ['le singe', 'la vache', 'le lion', "l'éléphant"], ok, 'We must choose the French name of the animal in the picture.', [`The picture shows ${en}.`, `In the word bank: ${fr('le singe')} = the monkey, ${fr('la vache')} = the cow, ${fr('le lion')} = the lion, ${fr("l'éléphant")} = the elephant.`, `So the answer is ${fr(ok)}.`], pics([P(pic)], true))));
  // 6 — possessive adjectives
  [['Les étudiants parlent avec', 'professeur.', ['leurs', 'son', 'leur'], 'leur', [`The owners are ${fr('les étudiants')} (the students): many people, so we need "their".`, `"Their" is ${fr('leur')} for one thing and ${fr('leurs')} for many things.`, `${fr('professeur')} has no s: it is one teacher. So the answer is ${fr('leur')}.`]],
   ["Demain, c'est", 'anniversaire.', ['ma', 'mon', 'mes'], 'mon', [`The sentence means "Tomorrow is my birthday", so we need "my".`, `"My" is ${fr('mon')} (masculine), ${fr('ma')} (feminine) or ${fr('mes')} (plural).`, `${fr('anniversaire')} is one masculine word. So the answer is ${fr('mon')}.`]],
   ['Tu portes', 'jupe.', ['ton', 'tes', 'ta'], 'ta', [`The owner is ${fr('tu')} (you), so we need "your".`, `"Your" is ${fr('ton')} (masculine), ${fr('ta')} (feminine) or ${fr('tes')} (plural).`, `${fr('jupe')} is one feminine word (${fr('une jupe')}). So the answer is ${fr('ta')}.`]],
   ['Nous aimons', 'grands-parents.', ['notre', 'nos', 'leur'], 'nos', [`The owner is ${fr('nous')} (we), so we need "our".`, `"Our" is ${fr('notre')} for one thing and ${fr('nos')} for many things.`, `${fr('grands-parents')} ends with s: it is plural. So the answer is ${fr('nos')}.`]]].forEach(([st, rest, opts, ok, steps]) => g6exam.push(mc('fr6-poss',
    `Possessive adjectives: ${fr(st)} …… ${fr(rest)}`, opts, ok, 'We must choose the word that shows who it belongs to.', steps)));
  // 7 — weather and seasons
  g6exam.push(mc('fr6-weather', 'Look at the picture. What is the weather like?', ['Il neige.', 'Il fait chaud.', 'Il fait froid.'], 'Il fait chaud.', 'We must choose the sentence that matches the weather in the picture.', ['The picture shows a very hot, sunny day.', `${fr('Il neige.')} means "It is snowing" and ${fr('Il fait froid.')} means "It is cold".`, `So the answer is ${fr('Il fait chaud.')} (It is hot.)`], pics([P('☀️'), P('🥵'), P('🏖️')], true)));
  g6exam.push(mc('fr6-weather', 'Look at the picture. What is the weather like?', ['Il fait chaud.', 'Le soleil brille.', 'Il neige.'], 'Il neige.', 'We must choose the sentence that matches the weather in the picture.', ['The picture shows snow and a snowman.', `${fr('Il fait chaud.')} means "It is hot" and ${fr('Le soleil brille.')} means "The sun is shining".`, `So the answer is ${fr('Il neige.')} (It is snowing.)`], pics([P('❄️'), P('⛄'), P('🌨️')], true)));
  g6exam.push(mc('fr6-weather', `Circle the correct season: ${fr('Les feuilles tombent')} ……`, ['en été', 'en hiver', 'en automne'], 'en automne', `${fr('Les feuilles tombent')} means "The leaves fall". We must choose the season when this happens.`, ['Leaves turn brown and fall from the trees in autumn.', `${fr('en été')} = in summer, ${fr('en hiver')} = in winter, ${fr('en automne')} = in autumn.`, `So the answer is ${fr('en automne')}.`], pics([P('🍂'), P('🍁')], true)));
  g6exam.push(mc('fr6-weather', `Circle the correct season: ${fr('Il fait beau et les oiseaux chantent')} ……`, ['en hiver', 'au printemps', 'en automne'], 'au printemps', `The sentence means "The weather is nice and the birds sing". We must choose the season.`, ['Nice weather, flowers and singing birds come in spring.', `${fr('en hiver')} = in winter, ${fr('au printemps')} = in spring, ${fr('en automne')} = in autumn.`, `So the answer is ${fr('au printemps')}. Remember: spring is the only season with ${fr('au')}.`], pics([P('🌸'), P('🐦')], true)));
  // 8 — faire
  [['Il', 'du vent en automne.', 'fait', `Weather sentences always use ${fr('il fait')}.`, 'It is windy in autumn.', '🌬️'], ['Nous', 'un pique-nique.', 'faisons', `With ${fr('nous')} the verb ends in -ons: ${fr('nous faisons')}.`, 'We have a picnic.', '🧺'], ['Tu', 'de la natation.', 'fais', `With ${fr('tu')} the verb is ${fr('fais')} (the same as with ${fr('je')}).`, 'You go swimming.', '🏊'], ['Ils', 'une promenade.', 'font', `With ${fr('ils')} the verb is the short form ${fr('font')}.`, 'They go for a walk.', '🚶']].forEach(([s, rest, ok, why, en, pic]) => g6exam.push(mc('fr6-faire',
    `Complete with the right form of ${fr('faire')}: ${fr(s)} …… ${fr(rest)}`, ['font', 'fais', 'fait', 'faisons'], ok, `We must choose the form of ${fr('faire')} that matches the subject ${fr(s)}.`, [`${fr('faire')}: ${fr('je fais')}, ${fr('tu fais')}, ${fr('il fait')}, ${fr('nous faisons')}, ${fr('vous faites')}, ${fr('ils font')}.`, why, `So the answer is ${fr(s + ' ' + ok + ' ' + rest)} (${en})`], pics([P(pic)], true))));
  // 9 — word order
  [["zoo • je • avec • Un • amis • vais • d'été, • mes • au • dimanche", "Un dimanche d'été, je vais au zoo avec mes amis.", 'On a summer Sunday, I go to the zoo with my friends.', [`Start with the capital letter: ${fr('Un')}. It begins the time phrase ${fr("Un dimanche d'été,")} (on a summer Sunday).`, `After the comma comes who + verb: ${fr('je vais')} (I go).`, `Then where and with whom: ${fr('au zoo')} + ${fr('avec mes amis')}.`]],
   ['porte • chaud, • un • Il • je • tee-shirt • fait • alors', 'Il fait chaud, alors je porte un tee-shirt.', 'It is hot, so I wear a T-shirt.', [`Start with the capital letter: ${fr('Il')}. With ${fr('fait chaud,')} it makes the weather: ${fr('Il fait chaud,')}`, `${fr('alors')} means "so". It joins the second idea.`, `Then who + verb + thing: ${fr('je porte un tee-shirt')}.`]],
   ['mangeons • grand • Nous • une • et • éléphant • regardons • pizza • un • nous', 'Nous regardons un grand éléphant et nous mangeons une pizza.', 'We look at a big elephant and we eat a pizza.', [`Start with the capital letter: ${fr('Nous')}.`, `First idea: ${fr('Nous regardons un grand éléphant')}. We look at an elephant, we do not eat it!`, `${fr('et')} means "and". Second idea: ${fr('nous mangeons une pizza')}.`]]].forEach(([words, ok, en, steps]) => g6exam.push(inp('fr6-order',
    `Put the words in order to write a sentence:<br><span class="bank">${words.split(' • ').map(fr).join(' • ')}</span>`, [{ a: [ok], wide: 1 }], 'The words of a sentence are mixed up. We must write them in the right order.', steps.concat([`So the sentence is: ${fr(ok)} (${en})`]))));

  D[4].subjects.french = { id: 'french', title: 'French', icon: '🇫🇷', examTitle: 'First Semester Final Exam Worksheet', lessons: g4lessons, exam: g4exam };
  D[6].subjects.french = { id: 'french', title: 'French', icon: '🇫🇷', examTitle: 'First Trimester Worksheet', lessons: g6lessons, exam: g6exam };
})();
