/* Asir Peaks Academy — course content (Grade 4 & Grade 6 Mathematics) */
(function () {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[R(0, a.length - 1)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const f = n => Number(n).toLocaleString('en-US', { maximumFractionDigits: 6 });
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const mcq = (q, correct, wrongs, ex, v) => {
    const w = []; wrongs.forEach(x => { x = String(x); if (x !== String(correct) && !w.includes(x)) w.push(x); });
    const opts = shuf([String(correct), ...w.slice(0, 3)]);
    return { t: 'mcq', q, opts, a: opts.indexOf(String(correct)), ex, v };
  };
  const inp = (q, fields, ex, v) => ({ t: 'inp', q, fields, ex, v });
  const one = (q, ans, ex, v, post) => inp(q, [{ a: [String(ans)], post: post || '' }], ex, v);

  /* ───────────────────────── GRADE 4 ───────────────────────── */
  const g4lessons = [
    {
      id: 'times', icon: '🍎', title: 'Times as many',
      intro: 'Compare two amounts using multiplication.',
      blocks: [
        { h: 'What does it mean?', p: '"<b>3 times as many as 8</b>" means 3 groups of 8. So we multiply: 3 × 8 = 24.' },
        { v: { kind: 'bar', n: 3, val: 8 } },
        { h: 'Going backwards', p: 'Sometimes we know the big number. "24 is 4 times as many as a number." To find the small number, we <b>divide</b>: 24 ÷ 4 = 6.' },
        { tip: 'Times as many → multiply. Finding the smaller amount → divide.' }
      ],
      gen() {
        if (R(0, 1)) { const a = R(2, 9), b = R(2, 9); return one(`The number which is <b>${a} times as many as ${b}</b> is …`, a * b, `${a} times as many as ${b} means ${a} groups of ${b}. ${a} × ${b} = ${a * b}.`, { kind: 'bar', n: a, val: b }); }
        const a = R(2, 8), b = R(3, 9); const n = pick(['Lila', 'Omar', 'Sara', 'Adam']);
        return one(`${n} has ${a * b} stickers. This is ${a} times the number of stickers Noor has. How many stickers does Noor have?`, b, `The big number is ${a * b}. To go back to the small number we divide: ${a * b} ÷ ${a} = ${b}.`);
      }
    },
    {
      id: 'expanded', icon: '🧩', title: 'Break apart to multiply',
      intro: 'Split a big number into hundreds, tens and ones.',
      blocks: [
        { h: 'Expanded form', p: 'A number can be split by place value. <b>254 = 200 + 50 + 4</b>.' },
        { h: 'The Distributive Property', p: 'To multiply 6 × 254, multiply 6 by each part and add:<br><b>6 × (200 + 50 + 4)</b> = 1,200 + 300 + 24 = 1,524.' },
        { tip: 'Look at each digit and its place: hundreds, tens, ones.' }
      ],
      gen() {
        const m = R(3, 9), [h, t, o] = shuf([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        const good = `${m} × (${h}00 + ${t}0 + ${o})`;
        return mcq(`${m} × ${h}${t}${o} =`, good, shuf([`${m} × (${h} + ${t} + ${o})`, `${m} × (${o}00 + ${t}0 + ${h})`, `${m} × (${h}00 + ${o}0 + ${t})`, `${m} × (${t}00 + ${h}0 + ${o})`]),
          `${h}${t}${o} has ${h} hundreds, ${t} tens and ${o} ones, so ${h}${t}${o} = ${h}00 + ${t}0 + ${o}.`);
      }
    },
    {
      id: 'tens', icon: '🚀', title: 'Multiply by 10s, 100s, 1,000s',
      intro: 'Use a basic fact, then count the zeros.',
      blocks: [
        { h: 'Use a fact you know', p: 'To solve 5,000 × 4, think <b>5 × 4 = 20</b>. Then put back the three zeros: <b>20,000</b>.' },
        { h: 'See the pattern', p: '50 × 4 = 200<br>500 × 4 = 2,000<br>5,000 × 4 = 20,000' },
        { tip: 'Careful! 5 × 4 = 20 already ends in a zero. Keep that zero AND add the others.' }
      ],
      gen() {
        const a = R(2, 9), b = R(2, 9), z = pick([10, 100, 1000]);
        return one(`${f(a * z)} × ${b} = …`, a * z * b, `Think ${a} × ${b} = ${a * b}. Then put back ${String(z).length - 1} zero(s): ${f(a * z * b)}.`);
      }
    },
    {
      id: 'mult21', icon: '✖️', title: '2-digit × 1-digit',
      intro: 'Multiply the tens, multiply the ones, then add.',
      blocks: [
        { h: 'Split the number', p: 'To solve <b>27 × 4</b>, split 27 into 20 and 7.' },
        { h: 'Multiply each part', p: '20 × 4 = 80<br>7 × 4 = 28<br>80 + 28 = <b>108</b>' },
        { tip: 'Tens first, ones next, then add the two answers.' }
      ],
      gen() {
        const a = R(12, 98), b = R(3, 9), T = Math.floor(a / 10) * 10, O = a % 10;
        return one(`What is ${a} × ${b}?`, a * b, `${T} × ${b} = ${T * b} and ${O} × ${b} = ${O * b}. Add them: ${T * b} + ${O * b} = ${a * b}.`);
      }
    },
    {
      id: 'area', icon: '🟩', title: 'Area models',
      intro: 'A picture that shows multiplication in parts.',
      blocks: [
        { h: 'How it works', p: 'Each box is the number on the <b>side</b> times the number on the <b>top</b>.' },
        { v: { kind: 'area', rows: [20, 5], cols: [10, 7], cells: [[200, '?'], [50, 35]] } },
        { h: 'Find the missing box', p: 'The empty box is in row 20 and column 7. So it is 20 × 7 = <b>140</b>.' },
        { tip: 'Point to the side number and the top number of the empty box. Multiply them.' }
      ],
      gen() {
        const m = R(3, 9), h = R(1, 6) * 100, t = R(2, 9) * 10, o = R(2, 9), cols = [h, t, o], cells = [cols.map(c => c * m)], i = R(0, 2);
        const ans = cells[0][i]; cells[0][i] = '?';
        return one('Which number is missing from the area model?', ans, `The empty box is under ${f(cols[i])} and next to ${m}. ${m} × ${f(cols[i])} = ${f(ans)}.`, { kind: 'area', rows: [m], cols, cells });
      }
    },
    {
      id: 'divis', icon: '🍕', title: 'Sharing equally & divisibility',
      intro: 'Can a number be shared with nothing left over?',
      blocks: [
        { h: 'Divisible', p: 'A number is <b>divisible</b> by 5 if you can share it into 5 equal groups with <b>nothing left over</b>. 35 ÷ 5 = 7, so 35 is divisible by 5.' },
        { h: 'Quick tricks', p: '÷ 2 → the number is even (ends in 0, 2, 4, 6, 8)<br>÷ 5 → ends in 0 or 5<br>÷ 10 → ends in 0' },
        { tip: 'Skip-count! If you land exactly on the number, it is divisible.' }
      ],
      gen() {
        const k = R(3, 9), good = k * R(3, 9); const wr = []; while (wr.length < 3) { const x = R(11, 79); if (x % k && !wr.includes(x)) wr.push(x); }
        return mcq(`${k} students bought exactly enough pens to share equally among themselves. Which could be the number of pens?`, good, wr, `${good} ÷ ${k} = ${good / k} with nothing left over. The other numbers leave a remainder when divided by ${k}.`);
      }
    },
    {
      id: 'remain', icon: '📚', title: 'Division with remainders',
      intro: 'What do we do with the leftovers?',
      blocks: [
        { h: 'Remainders', p: '35 ÷ 4: we know 4 × 8 = 32. Then 35 − 32 = 3 left over. So 35 ÷ 4 = <b>8 R3</b>.' },
        { h: 'Word problems', p: 'Bentley has 50 books and puts 9 on each shelf. 50 ÷ 9 = 5 R5. Five shelves are full, but 5 books still need a home. So he needs <b>6 shelves</b>.' },
        { tip: 'If the leftovers still need a place, add one more group.' }
      ],
      gen() {
        const d = R(3, 9), q = R(3, 9), r = R(1, d - 1), n = d * q + r;
        if (R(0, 1)) return inp(`Divide. ${n} ÷ ${d} =`, [{ a: [String(q)], post: 'R' }, { a: [String(r)] }], `${d} × ${q} = ${d * q}. Then ${n} − ${d * q} = ${r} left over. So ${n} ÷ ${d} = ${q} R${r}.`);
        return one(`A class has ${n} books and wants to put ${d} books on each shelf. How many shelves are needed?`, q + 1, `${n} ÷ ${d} = ${q} R${r}. ${q} shelves are full, and the ${r} extra book(s) need one more shelf: ${q} + 1 = ${q + 1}.`);
      }
    },
    {
      id: 'compare', icon: '⚖️', title: 'Compare expressions',
      intro: 'Work out each side, then use <, > or =.',
      blocks: [
        { h: 'Solve both sides first', p: '1600 ÷ 4 = 400 and 5 × 80 = 400. Both sides are the same, so <b>1600 ÷ 4 = 5 × 80</b>.' },
        { h: 'The signs', p: '<b>&lt;</b> means "is less than". <b>&gt;</b> means "is greater than". The open mouth always faces the bigger number.' },
        { tip: 'Write the answer under each side before you choose the sign.' }
      ],
      gen() {
        const a = R(2, 9), z = pick([10, 100]), b = R(2, 9), c = R(11, 19), d = R(2, 9);
        const L = [`${a * z} × ${b}`, a * z * b], Rr = pick([[`${c} × ${d * 10}`, c * d * 10], [`${a * z * b * 2} ÷ 2`, a * z * b], [`${a * z} + ${b}`, a * z + b]]);
        const s = L[1] < Rr[1] ? '<' : L[1] > Rr[1] ? '>' : '=';
        return { t: 'cmp', l: L[0], r: Rr[0], a: s, ex: `${L[0]} = ${f(L[1])} and ${Rr[0]} = ${f(Rr[1])}. So ${f(L[1])} ${s} ${f(Rr[1])}.` };
      }
    },
    {
      id: 'mult22', icon: '🏔️', title: '2-digit × 2-digit',
      intro: 'Two small multiplications, then add.',
      blocks: [
        { h: 'Step by step', p: 'To solve <b>89 × 24</b>:<br>1) 89 × 4 = 356 (the ones)<br>2) 89 × 20 = 1,780 (the tens)<br>3) 356 + 1,780 = <b>2,136</b>' },
        { v: { kind: 'vmul', a: 89, b: 24, steps: [356, 1780], ans: 2136 } },
        { tip: 'When you multiply by the tens digit, do not forget the zero!' }
      ],
      gen() {
        const a = R(21, 98), b = R(12, 59), o = b % 10, t = b - o;
        return one('Find the product.', a * b, `${a} × ${o} = ${f(a * o)} and ${a} × ${t} = ${f(a * t)}. Add: ${f(a * o)} + ${f(a * t)} = ${f(a * b)}.`, { kind: 'vmul', a, b });
      }
    }
  ];

  const M = (k, q, opts, a, ex, v) => ({ k, t: 'mcq', q, opts: opts.map(String), a, ex, v });
  const C = (k, l, r, a, ex) => ({ k, t: 'cmp', l, r, a, ex });
  const I = (k, q, fields, ex, v) => ({ k, t: 'inp', q, fields: fields.map(x => typeof x === 'object' && !Array.isArray(x) ? x : { a: [].concat(x).map(String) }), ex, v });
  const pens = 'Which of the following could be the number of pens they bought?';

  const g4exam = [
    M('times', 'The number which is <b>6 times as many as 6</b> is …', [24, 5, 12, 36], 3, '6 times as many as 6 means 6 groups of 6. 6 × 6 = 36.'),
    M('times', 'The number which is <b>3 times as many as 8</b> is …', [24, 5, 11, 83], 0, '3 groups of 8: 3 × 8 = 24.'),
    M('times', 'The number which is <b>5 times as many as 9</b> is …', [4, 45, 14, 83], 1, '5 groups of 9: 5 × 9 = 45.'),
    M('expanded', '6 × 254 =', ['6 × (500 + 60 + 2)', '6 × (200 + 50 + 4)', '6 × (600 + 20 + 5)', '6 × (600 + 50 + 2)'], 1, '254 has 2 hundreds, 5 tens and 4 ones: 254 = 200 + 50 + 4.'),
    M('expanded', '9 × 751 =', ['9 × (7 + 5 + 1)', '9 × (500 + 70 + 1)', '9 × (700 + 50 + 1)', '9 × (100 + 50 + 7)'], 2, '751 has 7 hundreds, 5 tens and 1 one: 751 = 700 + 50 + 1.'),
    M('expanded', '4 × 315 =', ['4 × (300 + 10 + 5)', '4 × (100 + 50 + 3)', '4 × (500 + 30 + 1)', '4 × (300 + 50 + 1)'], 0, '315 has 3 hundreds, 1 ten and 5 ones: 315 = 300 + 10 + 5.'),
    M('tens', '5,000 × 4 = …', ['20,000', '2,000', '200', '20'], 0, '5 × 4 = 20. Put back three zeros: 20,000.'),
    M('tens', '500 × 4 = …', ['20,000', '2,000', '200', '20'], 1, '5 × 4 = 20. Put back two zeros: 2,000.'),
    M('tens', '50 × 4 = …', ['20,000', '2,000', '200', '20'], 2, '5 × 4 = 20. Put back one zero: 200.'),
    M('mult21', 'What is 27 × 4?', [148, 31, 108, 828], 2, '20 × 4 = 80 and 7 × 4 = 28. 80 + 28 = 108.'),
    M('mult21', 'What is 28 × 6?', ['1,248', 128, 286, 168], 3, '20 × 6 = 120 and 8 × 6 = 48. 120 + 48 = 168.'),
    M('mult21', 'What is 82 × 9?', [128, 738, 7218, 34], 1, '80 × 9 = 720 and 2 × 9 = 18. 720 + 18 = 738.'),
    M('area', 'Which number is missing from the area model?', [14, 70, 140, 285], 2, 'The empty box is next to 20 and under 7. 20 × 7 = 140.', { kind: 'area', rows: [20, 5], cols: [10, 7], cells: [[200, '?'], [50, 35]] }),
    M('area', 'Which number is missing from the area model?', [200, 32, 240, 1600], 1, 'The empty box is next to 8 and under 4. 8 × 4 = 32.', { kind: 'area', rows: [8], cols: [200, 30, 4], cells: [['1,600', 240, '?']] }),
    M('area', 'Which number is missing from the area model?', [200, 32, 240, 1600], 2, 'The empty box is next to 8 and under 30. 8 × 30 = 240.', { kind: 'area', rows: [8], cols: [200, 30, 4], cells: [['1,600', '?', 32]] }),
    M('divis', 'Five students bought exactly enough pens to share equally among themselves. ' + pens, [22, 35, 36, 51], 1, '35 ÷ 5 = 7 with nothing left over. Numbers that 5 divides end in 0 or 5.'),
    M('divis', 'Four students bought exactly enough pens to share equally among themselves. ' + pens, [22, 35, 36, 51], 2, '36 ÷ 4 = 9 with nothing left over. The others leave a remainder.'),
    M('divis', 'Seven students bought exactly enough pens to share equally among themselves. ' + pens, [22, 15, 36, 14], 3, '14 ÷ 7 = 2 with nothing left over.'),
    M('remain', 'Bentley has 50 books and wants to put 9 books on a shelf. How many shelves will he need?', [7, 6, 5, 4], 1, '50 ÷ 9 = 5 R5. Five shelves are full and the 5 extra books need one more shelf: 6 shelves.'),
    M('remain', 'Bentley has 40 books and wants to put 6 books on a shelf. How many shelves will he need?', [7, 6, 5, 4], 0, '40 ÷ 6 = 6 R4. Six shelves are full and the 4 extra books need one more shelf: 7 shelves.'),
    M('remain', 'Bentley has 25 books and wants to put 7 books on a shelf. How many shelves will he need?', [7, 6, 5, 4], 3, '25 ÷ 7 = 3 R4. Three shelves are full and the 4 extra books need one more shelf: 4 shelves.'),
    M('times', 'Lila bought 24 postcards. This is 4 times the number of postcards that Karen bought. How many postcards did Karen buy?', [96, 6, 20, 244], 1, '4 × Karen = 24, so Karen = 24 ÷ 4 = 6.'),
    M('times', 'Lila bought 42 postcards. This is 6 times the number of postcards that Karen bought. How many postcards did Karen buy?', [60, 6, 7, 70], 2, '6 × Karen = 42, so Karen = 42 ÷ 6 = 7.'),
    M('times', 'Lila bought 18 postcards. This is 2 times the number of postcards that Karen bought. How many postcards did Karen buy?', [6, 7, 8, 9], 3, '2 × Karen = 18, so Karen = 18 ÷ 2 = 9.'),
    M('divis', '20 is divisible by 2, 5 and …', [10, 9, 7, 6], 0, '20 ÷ 10 = 2 with nothing left over. 9, 7 and 6 all leave a remainder.'),
    M('divis', '30 is divisible by 2, 5 and …', [8, 9, 7, 6], 3, '30 ÷ 6 = 5 with nothing left over.'),
    M('divis', '40 is divisible by 2, 5 and …', [8, 9, 7, 6], 0, '40 ÷ 8 = 5 with nothing left over.'),
    M('remain', 'Divide. 35 ÷ 4 =', ['8', '8, R3', '9', '9, R1'], 1, '4 × 8 = 32 and 35 − 32 = 3 left over. So 8 R3.'),
    M('remain', 'Divide. 37 ÷ 4 =', ['8', '8, R3', '9', '9, R1'], 3, '4 × 9 = 36 and 37 − 36 = 1 left over. So 9 R1.'),
    M('remain', 'Divide. 56 ÷ 7 =', ['8', '8, R3', '9', '9, R1'], 0, '7 × 8 = 56 exactly, so there is no remainder.'),
    C('compare', '1600 ÷ 4', '5 × 80', '=', '1600 ÷ 4 = 400 and 5 × 80 = 400. They are equal.'),
    C('compare', '900 × 9', '900 ÷ 9', '>', '900 × 9 = 8,100 and 900 ÷ 9 = 100. 8,100 is greater.'),
    C('compare', '20 × 17', '19 × 20', '<', '20 × 17 = 340 and 19 × 20 = 380. 340 is less.'),
    C('compare', '400 ÷ 8', '16 × 8', '<', '400 ÷ 8 = 50 and 16 × 8 = 128. 50 is less.'),
    C('compare', '10 ÷ 5', '5 × 10', '<', '10 ÷ 5 = 2 and 5 × 10 = 50. 2 is less.'),
    C('compare', '900 × 9', '900 + 9', '>', '900 × 9 = 8,100 and 900 + 9 = 909. 8,100 is greater.'),
    C('compare', '30 × 17', '16 × 30', '>', '30 × 17 = 510 and 16 × 30 = 480. 510 is greater.'),
    C('compare', '800 ÷ 8', '16 × 8', '<', '800 ÷ 8 = 100 and 16 × 8 = 128. 100 is less.'),
    I('mult21', 'Find the product.', [166], '80 × 2 = 160 and 3 × 2 = 6. 160 + 6 = 166.', { kind: 'vmul', a: 83, b: 2 }),
    I('mult22', 'Find the product.', [2136], '89 × 4 = 356 and 89 × 20 = 1,780. 356 + 1,780 = 2,136.', { kind: 'vmul', a: 89, b: 24 }),
    I('mult21', 'Find the product.', [450], '70 × 6 = 420 and 5 × 6 = 30. 420 + 30 = 450.', { kind: 'vmul', a: 75, b: 6 }),
    I('mult22', 'Find the product.', [3410], '62 × 5 = 310 and 62 × 50 = 3,100. 310 + 3,100 = 3,410.', { kind: 'vmul', a: 62, b: 55 }),
    I('times', 'Jamal weighs 6 times more than his baby sister Laila. Laila weighs 10 pounds. How much does Jamal weigh?', [{ a: ['60'], post: 'pounds' }], '6 times as much as 10 pounds: 6 × 10 = 60 pounds.', { kind: 'bar', n: 6, val: 10 }),
    I('times', 'Jamal weighs 5 times more than his baby sister Laila. Laila weighs 9 pounds. How much does Jamal weigh?', [{ a: ['45'], post: 'pounds' }], '5 times as much as 9 pounds: 5 × 9 = 45 pounds.', { kind: 'bar', n: 5, val: 9 }),
    I('times', 'Jamal weighs 8 times more than his baby sister Laila. Laila weighs 7 pounds. How much does Jamal weigh?', [{ a: ['56'], post: 'pounds' }], '8 times as much as 7 pounds: 8 × 7 = 56 pounds.', { kind: 'bar', n: 8, val: 7 })
  ];

  /* ───────────────────────── GRADE 6 ───────────────────────── */
  const sup = (b, e) => `${b}<sup>${e}</sup>`;
  const g6lessons = [
    {
      id: 'pconv', icon: '🔄', title: 'Percents, decimals & fractions',
      intro: 'Three ways to write the same amount.',
      blocks: [
        { h: 'Percent means "out of 100"', p: '60% = 60 out of 100 = <b>60/100</b>.' },
        { v: { kind: 'pct', p: 60 } },
        { h: 'Percent → decimal', p: 'Divide by 100 (move the decimal point 2 places left): 60% = <b>0.6</b>. And 175% = 1.75.' },
        { h: 'Decimal → percent', p: 'Multiply by 100 (move the point 2 places right): 0.04 = <b>4%</b>.' },
        { h: 'Fraction → percent', p: 'Make the bottom number 100: 18/25 = (18 × 4)/(25 × 4) = 72/100 = <b>72%</b>.' },
        { tip: 'To compare a percent, a decimal and a fraction, change them all to decimals first.' }
      ],
      gen() {
        const k = R(0, 2);
        if (k === 0) { const p = pick([5, 8, 12, 35, 45, 70, 90, 125, 150, 0.5]); return one(`Write ${p}% as a decimal.`, p / 100, `Divide by 100: move the decimal point 2 places to the left. ${p}% = ${p / 100}.`); }
        if (k === 1) { const d = pick([5, 10, 20, 25, 50]), n = R(1, d - 1); return one(`Write the ratio as a percent: ${n} out of ${d}`, n * 100 / d, `Multiply top and bottom by ${100 / d} to get a denominator of 100: ${n}/${d} = ${n * 100 / d}/100 = ${n * 100 / d}%.`, null, '%'); }
        const d = pick([0.03, 0.07, 0.25, 0.4, 0.65, 0.8, 1.5, 2.25]); return one(`Write ${d} as a percent.`, +(d * 100).toFixed(4), `Multiply by 100: move the decimal point 2 places to the right. ${d} = ${+(d * 100).toFixed(4)}%.`, null, '%');
      }
    },
    {
      id: 'pof', icon: '🏷️', title: 'Percent of a number',
      intro: 'Find a part when you know the percent and the whole.',
      blocks: [
        { h: 'The percent equation', p: '<b>part = percent × whole</b>. Write the percent as a decimal first.' },
        { h: 'Example', p: '25% of 80 → 0.25 × 80 = <b>20</b>.' },
        { v: { kind: 'pct', p: 25, label: '25% of 80 = 20' } },
        { h: 'Friendly percents', p: '50% is one half. 25% is one quarter. 10% is one tenth (just divide by 10).' },
        { tip: 'A discount is a "percent of" problem: 10% off $50 saves 0.10 × 50 = $5.' }
      ],
      gen() {
        const p = pick([10, 20, 25, 30, 40, 50, 60, 75, 5, 15, 150]), w = pick([20, 40, 60, 80, 120, 140, 200, 240, 400]);
        return one(`What is ${p}% of ${w}?`, +(p * w / 100).toFixed(4), `part = percent × whole. ${p}% = ${p / 100}, and ${p / 100} × ${w} = ${+(p * w / 100).toFixed(4)}.`, { kind: 'pct', p: Math.min(p, 100) });
      }
    },
    {
      id: 'pprob', icon: '🎯', title: 'Percent problems',
      intro: 'Find the percent, or find the whole.',
      blocks: [
        { h: 'What percent?', p: 'What percent of 60 is 15? Write part/whole: 15/60 = 1/4 = 25/100 = <b>25%</b>.' },
        { h: 'Find the whole', p: '36% of the paintings are portraits and there are 18 portraits.<br>18 = 0.36 × w, so w = 18 ÷ 0.36 = <b>50</b> paintings.' },
        { tip: 'Ask yourself: which number is the part, which is the whole, and which is the percent?' }
      ],
      gen() {
        if (R(0, 1)) { const w = pick([20, 25, 40, 50, 60, 80, 200]), p = pick([10, 20, 25, 30, 40, 50, 60, 75, 80]); const part = w * p / 100; if (part % 1) return this.gen(); return one(`What percent of ${w} is ${part}?`, p, `part/whole = ${part}/${w} = ${p}/100 = ${p}%.`, null, '%'); }
        const p = pick([10, 20, 25, 40, 50, 75]), w = pick([40, 60, 80, 120, 200, 360]); const part = w * p / 100;
        return one(`${p}% of the books in a library corner are comics. There are ${part} comics. How many books are there in all?`, w, `part = percent × whole → ${part} = ${p / 100} × w. Divide the part by the percent: ${part} ÷ ${p / 100} = ${w}.`);
      }
    },
    {
      id: 'expo', icon: '⚡', title: 'Exponents & powers',
      intro: 'A short way to write repeated multiplication.',
      blocks: [
        { h: 'Base and exponent', p: `In ${sup(2, 4)}, the <b>base</b> is 2 and the <b>exponent</b> is 4. It means 2 × 2 × 2 × 2 = <b>16</b>.` },
        { v: { kind: 'pow', b: 2, e: 4 } },
        { h: 'Watch out!', p: `${sup(2, 4)} is <b>not</b> 2 × 4. The exponent tells you how many times to write the base.` },
        { h: 'Words', p: `"Four to the third power" = ${sup(4, 3)} = 4 × 4 × 4 = 64. "Squared" means power 2, "cubed" means power 3.` },
        { tip: 'Fractions and decimals need parentheses: (2/3)² = 2/3 × 2/3 = 4/9.' }
      ],
      gen() {
        const b = R(2, 9), e = b > 5 ? R(2, 3) : R(2, 4);
        return one(`Evaluate ${sup(b, e)}.`, b ** e, `${Array(e).fill(b).join(' × ')} = ${f(b ** e)}. Multiply the base ${b} by itself ${e} times.`, { kind: 'pow', b, e });
      }
    },
    {
      id: 'order', icon: '🪜', title: 'Order of operations',
      intro: 'PEMDAS tells us what to do first.',
      blocks: [
        { h: 'The order', p: '<b>P</b>arentheses → <b>E</b>xponents → <b>M</b>ultiply / <b>D</b>ivide (left to right) → <b>A</b>dd / <b>S</b>ubtract (left to right).' },
        { h: 'Example', p: '10 + 3 × 4 → multiply first: 3 × 4 = 12 → then add: 10 + 12 = <b>22</b>.' },
        { h: 'With parentheses', p: `(8 − 3)${'<sup>2</sup>'} → parentheses first: 5 → then the exponent: ${sup(5, 2)} = <b>25</b>.` },
        { tip: 'A fraction bar works like parentheses: finish the top and the bottom separately, then divide.' }
      ],
      gen() {
        const k = R(0, 2), a = R(2, 9), b = R(2, 6), c = R(2, 6);
        if (k === 0) return one(`Evaluate ${a * 3} + ${b} × ${c}.`, a * 3 + b * c, `Multiply first: ${b} × ${c} = ${b * c}. Then add: ${a * 3} + ${b * c} = ${a * 3 + b * c}.`);
        if (k === 1) return one(`Evaluate (${a + b} − ${b})<sup>2</sup> + ${c}.`, a * a + c, `Parentheses: ${a + b} − ${b} = ${a}. Exponent: ${sup(a, 2)} = ${a * a}. Add: ${a * a} + ${c} = ${a * a + c}.`);
        return one(`Evaluate ${a * b * 2} ÷ ${b} − ${c} + ${sup(c, 2)}.`, a * 2 - c + c * c, `Exponent: ${sup(c, 2)} = ${c * c}. Divide: ${a * b * 2} ÷ ${b} = ${a * 2}. Then left to right: ${a * 2} − ${c} + ${c * c} = ${a * 2 - c + c * c}.`);
      }
    },
    {
      id: 'algexp', icon: '🔤', title: 'Algebraic expressions',
      intro: 'Use letters for numbers we do not know yet.',
      blocks: [
        { h: 'Words → symbols', p: '"A number z added to 27" → <b>27 + z</b><br>"A number y multiplied by 60" → <b>60y</b><br>"9 less than a number x" → <b>x − 9</b> (start with x!)' },
        { h: 'Evaluate', p: 'Put the number in place of the letter. 5n + 2 when n = 4 → 5(4) + 2 = 20 + 2 = <b>22</b>.' },
        { tip: '"Less than" flips the order: "9 less than x" starts with x, then takes away 9.' }
      ],
      gen() {
        const a = R(2, 9), b = R(1, 12), n = R(2, 9), v = pick(['n', 'x', 'b', 'w']);
        if (R(0, 1)) return one(`What is the value of ${a}${v} + ${b} when ${v} = ${n}?`, a * n + b, `Substitute ${v} = ${n}: ${a}(${n}) + ${b} = ${a * n} + ${b} = ${a * n + b}.`);
        return one(`Evaluate ${sup(v, 2)} − ${a}${v} for ${v} = ${n + a}.`, (n + a) ** 2 - a * (n + a), `Substitute ${v} = ${n + a}: ${sup(n + a, 2)} − ${a}(${n + a}) = ${(n + a) ** 2} − ${a * (n + a)} = ${(n + a) ** 2 - a * (n + a)}.`);
      }
    },
    {
      id: 'props', icon: '🧮', title: 'Properties & like terms',
      intro: 'Smart rules that make expressions simpler.',
      blocks: [
        { h: 'Commutative Property', p: 'You can change the <b>order</b>: 5 + 9 = 9 + 5.' },
        { h: 'Associative Property', p: 'You can change the <b>grouping</b>: 6 + (4 + x) = (6 + 4) + x.' },
        { h: 'Distributive Property', p: 'Multiply by each term inside: 3(x + 4) = 3x + 12.' },
        { h: 'Like terms', p: 'Terms with the same letter can be added: 12x + 21x = 33x. Numbers join with numbers: 7x + 8x − 3x + 11 + 13 = <b>12x + 24</b>.' },
        { tip: 'x alone means 1x. So x + 8x = 9x.' }
      ],
      gen() {
        const a = R(2, 12), b = R(2, 15), c = R(2, 12), x = pick(['x', 'h', 'p']);
        if (R(0, 1)) return inp(`Simplify: ${a}${x} + ${b} + ${c}${x}`, [{ a: [String(a + c)], post: `${x} +` }, { a: [String(b)] }], `Put like terms together: ${a}${x} + ${c}${x} = ${a + c}${x}. The number ${b} stays. Answer: ${a + c}${x} + ${b}.`);
        return inp(`Use the Distributive Property: ${a}(${x} + ${b})`, [{ a: [String(a)], post: `${x} +` }, { a: [String(a * b)] }], `Multiply ${a} by each term: ${a}(${x}) + ${a}(${b}) = ${a}${x} + ${a * b}.`);
      }
    },
    {
      id: 'gcflcm', icon: '🔗', title: 'GCF & LCM',
      intro: 'Greatest common factor and least common multiple.',
      blocks: [
        { h: 'GCF', p: 'The <b>greatest</b> number that divides both numbers.<br>Factors of 12: 1, 2, 3, 4, <b>6</b>, 12<br>Factors of 18: 1, 2, 3, <b>6</b>, 9, 18 → GCF = 6' },
        { h: 'LCM', p: 'The <b>smallest</b> number that both numbers go into.<br>Multiples of 4: 4, 8, <b>12</b>, 16…<br>Multiples of 6: 6, <b>12</b>, 18… → LCM = 12' },
        { tip: 'GCF is never bigger than the smaller number. LCM is never smaller than the bigger number.' }
      ],
      gen() {
        const g = pick([2, 3, 4, 5, 6]), m = R(2, 5), n = R(2, 6); if (m === n) return this.gen();
        const a = g * m, b = g * n, G = gcd(a, b), L = a * b / G;
        if (R(0, 1)) return one(`Find the greatest common factor (GCF) of ${a} and ${b}.`, G, `${G} is the largest number that divides both: ${a} ÷ ${G} = ${a / G} and ${b} ÷ ${G} = ${b / G}.`);
        return one(`Find the least common multiple (LCM) of ${a} and ${b}.`, L, `${L} is the smallest number both go into: ${a} × ${L / a} = ${L} and ${b} × ${L / b} = ${L}.`);
      }
    }
  ];

  const F = (a, post, pre) => ({ a: [].concat(a).map(String), post: post || '', pre: pre || '' });
  const g6exam = [
    M('pof', 'What is 25% of 80?', [15, 20, 25, 40], 1, '25% = 1/4, and 80 ÷ 4 = 20. (Or 0.25 × 80 = 20.)'),
    M('pconv', 'Which decimal is equal to 60%?', ['0.06', '0.6', '6.0', '60.0'], 1, '60% = 60/100 = 0.6. Move the decimal point 2 places to the left.'),
    M('pof', 'A shirt originally costs $50 and is 10% off. How much money do you save?', ['$2', '$5', '$10', '$15'], 1, '10% of $50 is 0.10 × 50 = $5. That is the money you save.'),
    M('pprob', 'Out of 20 questions on a quiz, Sara answered 15 correctly. What percent did she get right?', ['60%', '70%', '75%', '80%'], 2, '15/20 = (15 × 5)/(20 × 5) = 75/100 = 75%.'),
    M('pof', 'What is 50% of 140?', [35, 50, 70, 90], 2, '50% is one half. Half of 140 is 70.'),
    M('expo', `What is the value of ${sup(2, 4)}?`, [6, 8, 12, 16], 3, '2 × 2 × 2 × 2 = 16. The base 2 is multiplied 4 times (it is not 2 × 4).', { kind: 'pow', b: 2, e: 4 }),
    M('order', 'Evaluate 10 + 3 × 4 using the order of operations.', [22, 28, 52, 70], 0, 'Multiply first: 3 × 4 = 12. Then add: 10 + 12 = 22.'),
    M('algexp', 'What is the value of 5n + 2 when n = 4?', [11, 13, 20, 22], 3, 'Substitute n = 4: 5(4) + 2 = 20 + 2 = 22.'),
    M('algexp', 'Which algebraic expression means "9 less than a number x"?', ['9 − x', 'x − 9', 'x + 9', '9/x'], 1, '"Less than" flips the order: start with x and subtract 9 → x − 9.'),
    M('order', `Evaluate (8 − 3)<sup>2</sup>.`, [10, 16, 25, 55], 2, `Parentheses first: 8 − 3 = 5. Then ${sup(5, 2)} = 5 × 5 = 25.`),
    M('props', 'Which expression shows 6 + (4 + x) rewritten using the Associative Property?', ['(6 + 4) + x', '(4 + x) + 6', '6(4) + 6(x)', '10x'], 0, 'The Associative Property changes the grouping (the parentheses) but keeps the order.'),
    M('props', 'Which expression shows 5 + 9 rewritten using the Commutative Property?', ['5(9)', '9 + 5', '(5 + 9) + 0', '14 + 0'], 1, 'The Commutative Property changes the order of the numbers: 5 + 9 = 9 + 5.'),
    M('props', 'Use the Distributive Property to write an equivalent expression for 3(x + 4).', ['3x + 4', '3x + 7', '3x + 12', '12x + 3'], 2, 'Multiply 3 by each term: 3(x) + 3(4) = 3x + 12.'),
    M('gcflcm', 'What is the greatest common factor (GCF) of 12 and 18?', [2, 3, 6, 9], 2, 'Factors of 12: 1, 2, 3, 4, 6, 12. Factors of 18: 1, 2, 3, 6, 9, 18. The greatest one they share is 6.'),
    M('gcflcm', 'What is the least common multiple (LCM) of 4 and 6?', [2, 8, 12, 24], 2, 'Multiples of 4: 4, 8, 12… Multiples of 6: 6, 12… The smallest one they share is 12.'),

    I('pconv', 'Use equivalent ratios to write the ratio as a percent: <b>1 out of 5</b>', [F(20, '%')], '1/5 = (1 × 20)/(5 × 20) = 20/100 = 20%.'),
    I('pconv', 'Use equivalent ratios to write the ratio as a percent: <b>18 out of 25</b>', [F(72, '%')], '18/25 = (18 × 4)/(25 × 4) = 72/100 = 72%.'),
    I('pconv', 'Use equivalent ratios to write the ratio as a percent: <b>3 out of 20</b>', [F(15, '%')], '3/20 = (3 × 5)/(20 × 5) = 15/100 = 15%.'),
    I('pconv', 'Use equivalent ratios to write the ratio as a percent: <b>56 out of 200</b>', [F(28, '%')], '56/200 = (56 ÷ 2)/(200 ÷ 2) = 28/100 = 28%.'),
    I('pconv', 'Write <b>90%</b> as a decimal and as a fraction in simplest form.', [F(0.9, '', 'Decimal'), F('9/10', '', 'Fraction')], '90 ÷ 100 = 0.9. And 90/100 = 9/10 (divide top and bottom by 10).'),
    I('pconv', 'Write <b>175%</b> as a decimal and as a mixed number in simplest form.', [F(1.75, '', 'Decimal'), F(['1 3/4', '7/4'], '', 'Mixed number')], '175 ÷ 100 = 1.75. And 175/100 = 1 75/100 = 1 3/4.'),
    I('pconv', 'Write <b>0.4%</b> as a decimal and as a fraction in simplest form.', [F(0.004, '', 'Decimal'), F('1/250', '', 'Fraction')], '0.4 ÷ 100 = 0.004. And 0.4/100 = 4/1000 = 1/250.'),
    I('pconv', 'Write <b>0.04</b> as a percent and as a fraction in simplest form.', [F(4, '%', 'Percent'), F('1/25', '', 'Fraction')], '0.04 × 100 = 4%. And 4/100 = 1/25 (divide by 4).'),
    I('pconv', 'Write <b>0.75</b> as a percent and as a fraction in simplest form.', [F(75, '%', 'Percent'), F('3/4', '', 'Fraction')], '0.75 × 100 = 75%. And 75/100 = 3/4 (divide by 25).'),
    I('pconv', 'Write <b>2.5</b> as a percent and as a mixed number in simplest form.', [F(250, '%', 'Percent'), F(['2 1/2', '5/2'], '', 'Mixed number')], '2.5 × 100 = 250%. And 2.5 = 2 5/10 = 2 1/2.'),
    I('pconv', 'Write <b>3/5</b> as a decimal and as a percent.', [F(0.6, '', 'Decimal'), F(60, '%', 'Percent')], '3 ÷ 5 = 0.6. Then 0.6 × 100 = 60%.'),
    I('pconv', 'Write <b>1 3/8</b> as a decimal and as a percent.', [F(1.375, '', 'Decimal'), F(137.5, '%', 'Percent')], '3 ÷ 8 = 0.375, so 1 3/8 = 1.375. Then 1.375 × 100 = 137.5%.'),
    I('pconv', 'Write <b>1/200</b> as a decimal and as a percent.', [F(0.005, '', 'Decimal'), F(0.5, '%', 'Percent')], '1 ÷ 200 = 0.005. Then 0.005 × 100 = 0.5%.'),
    C('pconv', '15%', '0.145', '>', '15% = 0.150. And 0.150 is greater than 0.145.'),
    C('pconv', '4/5', '0.9', '<', '4/5 = 0.8. And 0.8 is less than 0.9.'),
    C('pconv', '35%', '1/3', '>', '35% = 0.35 and 1/3 ≈ 0.333… So 35% is greater.'),
    I('pprob', 'What percent of 60 is 15?', [F(25, '%')], '15/60 = 1/4 = 25/100 = 25%.'),
    I('pprob', 'What percent of 40 is 26?', [F(65, '%')], '26/40 = 13/20 = (13 × 5)/(20 × 5) = 65/100 = 65%.'),
    I('pof', '78% of 450 is what number?', [F(351)], 'part = percent × whole. 78% = 0.78, and 0.78 × 450 = 351.'),
    I('pof', '225% of 20 is what number?', [F(45)], '225% = 2.25, and 2.25 × 20 = 45.'),
    I('pof', 'A salesperson earns an 8% yearly commission based on the value of what she sold. How much will she earn in commission if the yearly sales are $250,000?', [F(20000, '', '$')], 'commission = 8% × 250,000 = 0.08 × 250,000 = $20,000.'),
    I('pprob', 'At an art show, 36% of the paintings are portraits. If there are 18 portraits, how many paintings are at the art show?', [F(50, 'paintings')], '18 = 0.36 × w. Divide the part by the percent: 18 ÷ 0.36 = 50 paintings.'),

    M('expo', `Write ${sup('t', 4)} in expanded form.`, ['t · t · t · t', '4 · t', 't + t + t + t', 't · 4 · 4 · 4'], 0, 'The exponent 4 means the base t is multiplied 4 times.'),
    M('expo', `Write ${sup('(1.7)', 5)} in expanded form.`, ['1.7 · 5', '1.7 · 1.7 · 1.7 · 1.7 · 1.7', '5 · 5 · 5 · 5 · 5', '1.7 + 1.7 + 1.7 + 1.7 + 1.7'], 1, 'The exponent 5 means the base 1.7 is multiplied 5 times.'),
    M('expo', 'Write the product as a single power: 12 · 12 · 12 · 12 · 12 · 12', [sup(6, 12), '12 · 6', sup(12, 6), sup(12, 5)], 2, '12 is multiplied 6 times, so the base is 12 and the exponent is 6.'),
    M('expo', 'Write the product as a single power: 1/5 · 1/5 · 1/5', [sup('(1/5)', 3), sup('(3/5)', 1), sup('(1/3)', 5), '3/5'], 0, '1/5 is multiplied 3 times. Keep parentheses around the fraction: (1/5)³.'),
    I('expo', `Evaluate ${sup(8, 4)}.`, [F(4096)], '8 × 8 × 8 × 8 = 64 × 64 = 4,096.', { kind: 'pow', b: 8, e: 4 }),
    I('expo', `Evaluate ${sup('(0.2)', 3)}.`, [F(0.008)], '0.2 × 0.2 × 0.2 = 0.04 × 0.2 = 0.008. Count 3 decimal places.'),
    I('order', 'Use the order of operations to simplify.', [F(11)], 'Top: 49 ÷ 7 = 7 and 3(5 + 6) = 33, so 18 − 7 + 33 = 44. Bottom: 2² = 4. Then 44 ÷ 4 = 11.', { kind: 'frac', top: '18 − 49 ÷ 7 + 3(5 + 6)', bot: '2<sup>2</sup>' }),
    I('order', `Use the order of operations to simplify: 28 + 11 · ${sup(3, 2)} − 4(7 − 2)`, [F(107)], '28 + 11 · 9 − 4(5) = 28 + 99 − 20 = 107. Parentheses → exponents → multiply → add and subtract.'),
    M('expo', 'Write and simplify: <b>four to the third power</b>', [`${sup(4, 3)} = 64`, `${sup(3, 4)} = 81`, '4 × 3 = 12', `${sup(4, 3)} = 12`], 0, 'Base 4, exponent 3: 4 × 4 × 4 = 64.'),
    M('expo', 'Write and simplify: <b>two-thirds to the second power</b>', [`${sup('(2/3)', 2)} = 4/6`, `${sup('(2/3)', 2)} = 4/9`, `${sup('(2/3)', 2)} = 2/9`, `${sup('(2/3)', 2)} = 4/3`], 1, '2/3 × 2/3 = 4/9. Square the top and the bottom.'),
    M('expo', 'Write and simplify: <b>the sum of 2 and 7, raised to the third power</b>', [`2 + ${sup(7, 3)} = 345`, '(2 + 7) × 3 = 27', `${sup('(2 + 7)', 3)} = 729`, `${sup(2, 3)} + ${sup(7, 3)} = 351`], 2, 'Add inside the parentheses first: 2 + 7 = 9. Then 9³ = 9 × 9 × 9 = 729.'),
    M('algexp', 'Write an algebraic expression: <b>a number, z, added to 27</b>', ['27z', '27 + z', '27 − z', 'z ÷ 27'], 1, 'Start with 27 and add z: 27 + z.'),
    M('algexp', 'Write an algebraic expression: <b>a number, y, multiplied by 60</b>', ['60 + y', 'y ÷ 60', '60y', sup('y', 60)], 2, 'Multiplying a letter by a number is written with the number first: 60y.'),
    M('algexp', 'Write an algebraic expression: <b>a number, x, raised to the tenth power</b>', ['10x', sup(10, 'x'), 'x + 10', sup('x', 10)], 3, 'The base is x and the exponent is 10.'),
    I('algexp', `Evaluate ${sup('b', 3)} − 5b for b = 4.`, [F(44)], '4³ − 5(4) = 64 − 20 = 44.'),
    I('algexp', 'Evaluate 8(x + 3) − 2x for x = 6.', [F(60)], '8(6 + 3) − 2(6) = 8(9) − 12 = 72 − 12 = 60.'),
    I('algexp', 'Evaluate for w = 9.', [F(407)], '5(9²) + (9 + 3)/6 = 5(81) + 12/6 = 405 + 2 = 407.', { kind: 'expr', html: '<span>5w<sup>2</sup> +</span><span class="fr"><i>w + 3</i><i>6</i></span>' }),
    I('algexp', `Evaluate 6${sup('y', 2)} − 8y + 11 for y = 3.`, [F(41)], '6(3²) − 8(3) + 11 = 54 − 24 + 11 = 41.'),
    I('props', 'Simplify: 7x + 8x − 3x + 11 + 13. Then evaluate for x = 2 to check.', [F(12, 'x +'), F(24), F(48, '', 'Value when x = 2')], 'Like terms: (7 + 8 − 3)x = 12x and 11 + 13 = 24 → 12x + 24. Check: 12(2) + 24 = 48.'),
    I('props', `Simplify: 4${sup('x', 2)} + 8x + 2x + 17 − 4. Then evaluate for x = 2 to check.`, [F(4, 'x² +'), F(10, 'x +'), F(13), F(49, '', 'Value when x = 2')], '4x² stays alone. 8x + 2x = 10x. 17 − 4 = 13 → 4x² + 10x + 13. Check: 16 + 20 + 13 = 49.'),
    I('props', 'Use the Associative Property and simplify: (5x + 8) + 11', [F(5, 'x +'), F(19)], 'Regroup the numbers: 5x + (8 + 11) = 5x + 19.'),
    I('props', 'Use the Associative Property and simplify: (27 + x) + 3x', [F(27, '+'), F(4, 'x')], 'Regroup: 27 + (x + 3x). Remember x = 1x, so x + 3x = 4x → 27 + 4x.'),
    I('props', 'Use the Associative Property and simplify: 10 · (6 · d)', [F(60, 'd')], 'Regroup the numbers: (10 · 6) · d = 60d.'),
    I('props', 'Use the Associative Property and simplify: 1/5 · (5/6 · 1/2 y)', [F('1/12', 'y')], '1/5 × 5/6 = 1/6. Then 1/6 × 1/2 = 1/12 → (1/12)y.'),
    I('props', 'Use the Commutative Property and simplify: 12x + 9 + 21x', [F(33, 'x +'), F(9)], 'Swap 9 and 21x so the like terms meet: 12x + 21x + 9 = 33x + 9.'),
    I('props', 'Use the Commutative Property and simplify: 1.5 · 8h · 10', [F(120, 'h')], 'Swap 8h and 10: 1.5 × 10 = 15, then 15 × 8h = 120h.'),
    I('props', 'Use the Commutative Property and simplify: x + 5 + 8x', [F(9, 'x +'), F(5)], 'Swap 5 and 8x: x + 8x + 5 = 9x + 5.'),
    I('props', 'Use the Commutative Property and simplify: 75 · c · 3', [F(225, 'c')], 'Swap c and 3: 75 × 3 = 225 → 225c.'),
    I('gcflcm', 'Find the greatest common factor (GCF) of 24 and 36.', [F(12)], 'Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24. Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36. The greatest shared one is 12.'),
    I('gcflcm', 'Find the greatest common factor (GCF) of 35 and 50.', [F(5)], 'Factors of 35: 1, 5, 7, 35. Factors of 50: 1, 2, 5, 10, 25, 50. The greatest shared one is 5.'),
    I('gcflcm', 'Find the least common multiple (LCM) of 14 and 18.', [F(126)], '14 = 2 × 7 and 18 = 2 × 3². LCM = 2 × 3² × 7 = 126.'),
    I('gcflcm', 'Find the least common multiple (LCM) of 6 and 7.', [F(42)], '6 and 7 share no factors except 1, so multiply them: 6 × 7 = 42.')
  ];

  window.APA_DATA = {
    4: { label: 'Grade 4', subjects: { math: { title: 'Mathematics', icon: '➗', examTitle: 'Second Midterm Revision', lessons: g4lessons, exam: g4exam } } },
    6: { label: 'Grade 6', subjects: { math: { title: 'Mathematics', icon: '📐', examTitle: 'First Term Revision', lessons: g6lessons, exam: g6exam } } }
  };
})();
