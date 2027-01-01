/* Asir Peaks Academy — English, Grade 6 (First Semester Final Revision). */
(function () {
  const D = window.APA_DATA; if (!D) return;
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[R(0, a.length - 1)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i);[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const P = (p, w, en) => ({ p, w, en });
  const pics = items => ({ kind: 'pics', items });
  const pm = (q, correct, wrongs, ex) => { const opts = shuf([correct, ...wrongs.slice(0, 3)]); return { t: 'mcq', q, opts, a: opts.indexOf(correct), ex }; };
  const pool = list => function () { const x = pick(list); return pm(x[0], x[1], shuf(x[2]), x[3]); };
  const exam = [], sections = [];
  const section = (title, icon) => sections.push({ title, icon, from: exam.length, to: exam.length });
  const add = (k, q, opts, a, why, ask, tip, v) => { exam.push({ k, t: 'mcq', q, opts, a, ex: why, v, sol: { ask, steps: [tip, why, `So the answer is: <b>${opts[a]}</b>`] } }); sections[sections.length - 1].to = exam.length; };
  const S = (k, ask, tip, v) => (q, opts, a, why) => add(k, q, opts, a, why, ask, tip, v);

  /* ───────── vocabulary (Unit 2: You and Me) ───────── */
  // word: [set, meaning from the worksheet, short meaning, picture]
  const W = {
    conserve: [1, 'To protect and preserve natural resources from waste or harm', 'to protect and not waste', '♻️'],
    demeanor: [1, 'Outward behavior, attitude, or facial expression', 'the way a person looks and behaves', '🙂'],
    preoccupied: [1, 'Deeply absorbed in thought or worry about something', 'busy thinking or worrying about something', '💭'],
    unwelcome: [1, 'Not wanted, pleasant, or gladly received', 'not wanted', '🚫'],
    erratically: [1, 'Moving or behaving in an irregular, unpredictable way', 'in an irregular, unpredictable way', '〰️'],
    publicize: [1, 'To make something widely known to the public or community', 'to make something widely known', '📢'],
    hesitantly: [1, 'Characterized by acting or speaking slowly and nervously', 'slowly and nervously', '🐢'],
    savor: [1, 'To take great delight in; to appreciate fully', 'to enjoy fully', '😋'],
    acquire: [1, 'To gain knowledge, skills, or traits through effort or experience', 'to gain through effort', '🎓'],
    circuit: [1, 'An established journey or route consisting of a series of events', 'a regular route or journey', '🔁'],
    attribute: [2, 'A quality or feature characteristic of someone or something', 'a quality or feature', '⭐'],
    diverge: [2, 'To separate and go in different directions', 'to go in different directions', '🔀'],
    merit: [2, 'A good quality or achievement deserving of reward', 'a good quality that deserves a reward', '🏅'],
    subvert: [2, 'To undermine, overthrow, or cause the downfall of something', 'to overturn or weaken', '🔨'],
    sundry: [2, 'Consisting of different things; miscellaneous; various', 'various; of many kinds', '🧺'],
    vehemently: [2, 'With great energy, force, and passion', 'with great energy and passion', '🔥'],
    prolific: [2, 'Producing a large amount of creative work or writing', 'producing a lot of work', '✍️'],
    anthologies: [2, 'Published collections of poems, stories, or writings', 'collections of poems or stories', '📚'],
    confront: [2, 'To face up to and deal directly with a difficult problem', 'to face a problem directly', '🛡️'],
    reveal: [2, 'To make something previously hidden or secret known', 'to make a secret known', '🎁'],
    crystal: [3, 'Clear and bright like fine glassware, suggesting elegance', 'clear and bright like fine glass', '💎'],
    landing: [3, 'A wide, flat platform between sections of a staircase', 'a flat platform between stairs', '🪜'],
    splinter: [3, 'A small, thin, sharp piece of wood broken off from a board', 'a small, sharp piece of wood', '🪵'],
    attempt: [3, 'To make an effort or try to accomplish something', 'to try', '🧗'],
    fabric: [3, 'Woven cloth or material', 'cloth', '🧵'],
    gesture: [3, 'A movement or action that expresses a feeling or attitude', 'a movement that shows a feeling', '👋'],
    previously: [3, 'Happening at an earlier time; beforehand', 'at an earlier time', '⏪'],
    detect: [3, 'To discover or notice the presence of something hidden', 'to notice or discover', '🔍'],
    foreman: [3, 'The supervisor or leader of a group of workers', 'the leader of a group of workers', '👷'],
    webmaster: [3, 'A person who designs and maintains a website', 'a person who builds and runs a website', '💻'],
    nervous: [1, 'Worried or afraid about what might happen', 'worried or afraid', '😰'],
    environment: [1, 'The surroundings in which people, animals, and plants live', 'the world around us', '🌳'],
    haltingly: [1, 'In a slow way, with many stops, because of fear or doubt', 'slowly, stopping often', '🚶']
  };
  const setWords = n => Object.keys(W).filter(w => W[w][0] === n);
  const vocabLesson = (n, id, title, intro, note) => ({
    id, icon: ['', '🌱', '🎭', '🪜'][n], title, intro,
    blocks: [
      { h: 'Words and meanings', p: note },
      { v: pics(setWords(n).slice(0, 10).map(w => P(W[w][3], w, W[w][2]))) },
      ...(n === 1 ? [{ v: pics(['nervous', 'environment', 'haltingly'].map(w => P(W[w][3], w, W[w][2]))) }] : []),
      { h: 'Use the context', p: 'Read the whole sentence. Look for clue words near the gap, then try each choice in the sentence.' },
      { tip: n === 1 ? '<b>hesitantly</b> and <b>haltingly</b> both mean slowly and unsurely. <b>erratically</b> is different: it means in an unpredictable way.' : n === 2 ? '<b>diverge</b> = go apart. <b>subvert</b> = overturn. <b>confront</b> = face. Learn the three verbs together.' : 'Many of these words come from the poem “Mother to Son”: crystal stair, splinters, landings.' }
    ],
    gen() { const ws = setWords(n), w = pick(ws), oth = shuf(ws.filter(x => x !== w)); return R(0, 1) ? pm(`What does <b>${w}</b> mean?`, W[w][2], oth.map(x => W[x][2]), `${w} means “${W[w][2]}”.`) : pm(`Which word means “${W[w][2]}”?`, w, oth, `The word is ${w}.`); }
  });
  const base = { savoring: 'savor', halting: 'haltingly' };

  section('Section 1 · Vocabulary', '📚');
  const V = (q, opts, a) => { const word = opts[a], key = base[word] || word; add('e6-vocab' + W[key][0], q, opts, a, `<b>${word}</b> — ${key !== word ? key + ' means ' : 'it means '}“${W[key][2]}”. It is the only choice that fits the sentence.`, 'We must choose the vocabulary word that completes the sentence.', 'Read the whole sentence and find the clue words. Then try each choice in the gap.'); };
  V('Mrs. Jesky\'s science unit focused on the environment and how communities can _______ natural resources.', ['conserve', 'subvert', 'diverge', 'detect'], 0);
  V('Bryan was assigned the role of _______ because he knew how to build websites and present ideas clearly.', ['foreman', 'webmaster', 'splinter', 'circuit'], 1);
  V('Before entering the science classroom, Bryan felt _______ because he worried about letting his group down again.', ['crystal', 'sundry', 'nervous', 'prolific'], 2);
  V('The _______ is the surroundings in which people, animals, and plants live and interact.', ['landing', 'gesture', 'merit', 'environment'], 3);
  V('In Langston Hughes\'s poem “Mother to Son,” the speaker says life for her has not been a _______ stair.', ['crystal', 'preoccupied', 'erratically', 'hesitantly'], 0);
  V('A small, thin, sharp piece of wood broken off from a larger board is called a _______.', ['fabric', 'splinter', 'circuit', 'attribute'], 1);
  V('When climbing a staircase, a wide, flat platform between sections of stairs is known as a _______.', ['foreman', 'merit', 'landing', 'webmaster'], 2);
  V('To make an effort to do something difficult is to _______ it.', ['diverge', 'savor', 'subvert', 'attempt'], 3);
  V('Woven cloth or textile material used for making clothes is called _______.', ['fabric', 'anthology', 'splinter', 'merit'], 0);
  V('A movement of the hand or head made to express a feeling or idea is a _______.', ['circuit', 'gesture', 'landing', 'foreman'], 1);
  V('The sudden announcement of a group project was _______ news to Bryan, whose palms immediately became damp.', ['crystal', 'prolific', 'unwelcome', 'sundry'], 2);
  V('Walking slowly and stopping at the doorway because of fear means walking _______.', ['vehemently', 'previously', 'erratically', 'haltingly'], 3);
  V('Mrs. Jesky noticed Bryan\'s quiet, worried _______ and asked him what was on his mind.', ['demeanor', 'circuit', 'splinter', 'fabric'], 0);
  V('After science class, Bryan\'s head was spinning, and he remained _______ with thoughts of past mistakes.', ['crystal', 'preoccupied', 'sundry', 'prolific'], 1);
  V('Bryan\'s group needed to _______ their community recycling plan so everyone in town would learn about it.', ['subvert', 'diverge', 'publicize', 'detect'], 2);
  V('When a machine or person moves in an unpredictable, irregular way, they are acting _______.', ['previously', 'hesitantly', 'vehemently', 'erratically'], 3);
  V('Through hard work and practice with Mr. Lema, Francisco hoped to _______ strong English reading skills.', ['acquire', 'subvert', 'diverge', 'confront'], 0);
  V('Migrant farm families traveled an established yearly _______ from one harvest camp to the next.', ['demeanor', 'circuit', 'gesture', 'landing'], 1);
  V('Papá tilted his head like a parrot, listening carefully to _______ any strange noises in the car\'s engine.', ['savor', 'publicize', 'detect', 'diverge'], 2);
  V('The camp _______ was the supervisor in charge of hiring and directing the field workers.', ['webmaster', 'anthology', 'splinter', 'foreman'], 3);
  V('Francisco was _______ the thought of starting sixth grade and finally returning to school.', ['savoring', 'subverting', 'confronting', 'diverging'], 0);
  V('An event that happened at an earlier time occurred _______.', ['vehemently', 'previously', 'erratically', 'haltingly'], 1);
  V('To _______ a secret means to make something that was hidden known to others.', ['conserve', 'subvert', 'reveal', 'diverge'], 2);
  V('In “Personal Statement: Individual Twin,” the author describes each unique quality or characteristic as an _______.', ['anthology', 'landing', 'circuit', 'attribute'], 3);
  V('Although the twins grew up together, their hobbies and paths began to _______ when they chose different high schools.', ['diverge', 'savor', 'acquire', 'conserve'], 0);
  V('Students who demonstrate excellence and hard work deserve recognition for their _______.', ['splinter', 'merit', 'foreman', 'fabric'], 1);
  V('The author rebelled in order to _______ the unfair assumption that twins share the exact same personality.', ['publicize', 'savor', 'subvert', 'acquire'], 2);
  V('The table was covered with _______ items, including miscellaneous books, sketches, and camera lenses.', ['crystal', 'unwelcome', 'nervous', 'sundry'], 3);
  V('He argued _______, speaking with intense energy and passion about his right to an individual identity.', ['vehemently', 'hesitantly', 'previously', 'erratically'], 0);
  V('Langston Hughes was a _______ writer who published dozens of books of poetry, plays, novels, and essays.', ['halting', 'prolific', 'unwelcome', 'preoccupied'], 1);
  V('Fifty years after his death, Hughes\'s poems continue to appear in published collections called _______.', ['circuits', 'gestures', 'anthologies', 'landings'], 2);
  V('Great writers often _______ injustice directly rather than ignoring unfair social conditions.', ['diverge', 'savor', 'acquire', 'confront'], 3);
  // matching sets → one question per word
  [1, 2, 3].forEach(n => { const ws = setWords(n).slice(0, 10); ws.forEach((w, i) => { const others = [1, 2, 3].map(d => ws[(i + d * 3) % 10]).filter(x => x !== w), pos = i % 4, opts = others.map(x => W[x][1]); opts.splice(pos, 0, W[w][1]);
    add('e6-vocab' + n, `Match the word with its meaning: <b>${w}</b>`, opts, pos, `<b>${w}</b> means: ${W[w][1].charAt(0).toLowerCase() + W[w][1].slice(1)}.`, 'We must choose the definition that matches the vocabulary word.', 'Say the word in a sentence you remember from the unit. Which meaning fits that sentence?'); }); });

  /* ───────── grammar ───────── */
  section('Section 2 · Grammar', '🧱');
  let q = S('e6-antecedent', 'The question is about a pronoun and its antecedent (the noun it stands for).', 'A pronoun must agree with its antecedent in <b>number</b> (one or many) and <b>gender</b>, and it must be clear which noun it means.');
  q('Identify the antecedent of the underlined pronoun: “The morning after my teacher came, <u>she</u> led me into her room.”', ['morning', 'teacher', 'room', 'doll'], 1, '“She” is a person who can lead someone. The only person named before it is the teacher.');
  q('Identify the antecedent of the underlined pronoun: “Some of the Dodgers realized I could help <u>their</u> team win.”', ['Dodgers', 'world series', 'dollars', 'mind'], 0, '“Their” means “belonging to them”. The team belongs to the Dodgers.');
  q('Choose the correct pronoun: “The Renaissance took place in Europe. _______ lasted from the fourteenth to the sixteenth century.”', ['They', 'He', 'It', 'She'], 2, 'The Renaissance is one thing (a period of time), so we use the singular pronoun “It”.');
  q('Choose the correct pronoun: “Achievements in art and literature shaped the Renaissance. _______ made it a special era.”', ['It', 'He', 'She', 'They'], 3, '“Achievements” is plural, so the pronoun must be plural: “They”.');
  q('Choose the correct pronoun: “The Mona Lisa hangs in the Louvre in Paris. _______ is one of the most famous paintings in the world.”', ['It', 'She', 'He', 'They'], 0, 'The Mona Lisa is a painting — one thing — so we use “It”, even though it shows a woman.');
  q('Choose the correct pronoun: “Mr. Umber teaches us Italian. _______ lived in Rome for several years.”', ['It', 'He', 'They', 'We'], 1, 'Mr. Umber is one man, so the pronoun is “He”.');
  q('How should this sentence be corrected? “My brother has a science test tomorrow, so it is going to study tonight.”', ['Change it to we', 'Change it to she', 'Change it to he', 'No change is needed'], 2, 'The one who studies is “my brother”, one male person, so “it” must be “he”.');
  q('How should this sentence be corrected? “All of the soccer teams promote its star players.”', ['Change teams to team', 'Change its to his', 'No change is needed', 'Change its to their'], 3, '“Teams” is plural, so the possessive pronoun must be plural too: “their”.');
  q('Which sentence eliminates the vague pronoun in: “Andrea and her sister baked bread. She had a special talent for it.”?', ['Andrea and her sister baked bread. Her sister had a special talent for it.', 'Andrea and her sister baked bread. They had a special talent for it.', 'Andrea and her sister baked bread. It had a special talent for it.', 'Andrea and her sister baked bread. She baked it well.'], 0, '“She” could mean Andrea or her sister — it is vague. Naming “Her sister” makes it clear who had the talent.');
  q('Which sentence has a clear pronoun-antecedent reference?', ['The diplomats met with the reporters. They had traveled from Puerto Rico.', 'The diplomats, who had traveled from Puerto Rico, met with the reporters.', 'John Adams disagreed with Thomas Jefferson, so he changed his mind.', 'When the glass fell onto the plate, it broke into pieces.'], 1, 'Here “who” sits right next to “diplomats”, so it is clear who traveled. In the other sentences “they”, “he” and “it” could mean two different nouns.');
  q('Choose the pronoun that agrees in number and gender: “My sister studies music from the Renaissance period. _______ attends a music school.”', ['They', 'He', 'She', 'It'], 2, '“My sister” is one female person, so the pronoun is “She”.');
  q('Choose the pronoun that agrees with its antecedent: “The park district offers three summer sports. _______ are baseball, swimming, and soccer.”', ['It', 'He', 'She', 'They'], 3, '“Three summer sports” is plural, and the verb is “are”, so we need “They”.');
  q = S('e6-case', 'The question is about subject pronouns and object pronouns.', '<b>Subject</b> pronouns do the action: I, he, she, we, they. <b>Object</b> pronouns receive it or follow a preposition: me, him, her, us, them.');
  q('Choose the correct pronoun to replace the underlined words: “Mrs. Yoshida drove <u>Kay, Don, and me</u> to the library.”', ['us', 'we', 'they', 'I'], 0, 'The group includes “me” and it receives the action (drove whom?), so we need the object pronoun “us”.');
  q('Choose the correct pronoun to replace the underlined name: “<u>Consuela</u> practices the violin almost every afternoon.”', ['Her', 'She', 'Them', 'Us'], 1, 'Consuela does the action, so she is the subject. The subject pronoun for one girl is “She”.');
  q('Choose the correct pronoun to replace the underlined name: “Dad invited <u>Mindy</u> to the championship game.”', ['she', 'he', 'her', 'they'], 2, 'Mindy receives the action (invited whom?), so we need the object pronoun “her”.');
  q('Choose the correct pronoun: “I brought several plates of fresh fruit to <u>Stella and Joanna</u>.”', ['they', 'she', 'we', 'them'], 3, 'The two girls come after the preposition “to”, so we need the object pronoun “them”.');
  q('Choose the correct pronoun to replace the underlined subject: “<u>Alex, Pedro, and I</u> are joining the debate club.”', ['We', 'Us', 'Them', 'Him'], 0, 'The group includes “I” and does the action, so we need the subject pronoun “We”.');
  q('How should this sentence be corrected? “Them mow lawns during summer vacation to earn money.”', ['Change Them to Her', 'Change Them to They', 'Change Them to Him', 'No change is needed'], 1, 'The word is the subject of “mow”. “Them” is an object pronoun; the subject form is “They”.');
  q('How should this sentence be corrected? “She told he a funny story about her trip.”', ['Change she to her', 'Change he to they', 'Change he to him', 'No change is needed'], 2, 'The person who was told receives the action, so we need the object pronoun “him”, not “he”.');
  q('How should this sentence be corrected? “Her brought Cara to the museum for a visit.”', ['Change Cara to she', 'Change Her to Us', 'No change is needed', 'Change Her to She'], 3, 'The word is the subject of “brought”. “Her” is an object pronoun; the subject form is “She”.');
  q('What is the function of the underlined pronoun? “In this manner, I carried <u>him</u> to the headland.”', ['Object of a verb', 'Subject of a sentence', 'Object of a preposition', 'Possessive pronoun'], 0, '“Him” answers “carried whom?”. It receives the action of the verb “carried”, so it is the object of a verb.');
  q('What is the function of the underlined pronoun? “There were threats against <u>me</u> and my family.”', ['Subject of a sentence', 'Object of a preposition', 'Direct object of a verb', 'Possessive pronoun'], 1, '“Me” comes after the preposition “against”, so it is the object of a preposition.');
  q('Which sentence uses personal pronouns in the correct case?', ['Me and him walked one mile to school every morning.', 'Paula asked they for help with the science project.', 'We nervously watched the big brown dog approach us.', 'Byron lent I this interesting book about penguins.'], 2, '“We” is the subject and “us” is the object — both are right. The others use object forms as subjects or subject forms as objects.');
  q('Choose the correct pronouns: “Between you and _______, Mrs. Jesky gave _______ the best role in the project.”', ['I / we', 'me / we', 'I / us', 'me / us'], 3, '“Between” is a preposition, so it takes “me”. “Gave” needs an object, so it takes “us”.');
  q = S('e6-possessive', 'The question is about possessive pronouns — words that show who owns something.', '<b>Before a noun:</b> my, your, his, her, its, our, their. <b>Standing alone:</b> mine, yours, his, hers, ours, theirs. Possessive pronouns never take an apostrophe.');
  q('Choose the correct possessive pronoun: “The red house on the corner is _______.”', ['ours', 'our', 'we', 'us'], 0, 'No noun follows the gap, so we need the stand-alone form “ours”.');
  q('How should this sentence be corrected? “She hand shot up when the teacher asked for volunteers.”', ['Change She to Hers', 'Change She to Her', 'Change She to Him', 'No change is needed'], 1, 'The word comes before the noun “hand” and shows whose hand, so it must be “Her”.');
  q('How should this sentence be corrected? “Will strummed him guitar and invited everyone to sing.”', ['Change him to he', 'Change him to we', 'Change him to his', 'No change is needed'], 2, 'The guitar belongs to Will, so we need the possessive “his” before the noun “guitar”.');
  q('Choose the correct possessive pronoun: “The computer quickly stores massive data in _______ memory.”', ['it\'s', 'it', 'their', 'its'], 3, 'The memory belongs to the computer (one thing), so we use “its”. “It\'s” with an apostrophe means “it is”.');
  q('Which sentence uses a standalone possessive pronoun correctly?', ['Irene claimed that the blue gloves were hers.', 'This yellow notebook on the desk is her.', 'Those silver telescopes by the window are their.', 'The clever conservation idea was their.'], 0, 'At the end of a sentence, with no noun after it, we use hers / theirs — not her / their.');
  q('Which sentence uses a possessive pronoun before a noun correctly?', ['They lab instruments needed to be locked up.', 'Kim and Jason found their kittens beneath the porch.', 'Me birthday party will be held in the cafeteria.', 'We dog is a friendly Labrador Retriever.'], 1, '“Their kittens” is correct. The others should be Their lab instruments, My birthday party and Our dog.');
  q('Replace the underlined words with a possessive pronoun: “The city is reviewing <u>the city\'s</u> plan for a new park.”', ['their', 'it\'s', 'its', 'hers'], 2, 'A city is one thing, so its possessive pronoun is “its” (no apostrophe).');
  q('Replace the underlined words with a possessive pronoun: “The clever website design was <u>Jim\'s and Akira\'s</u>.”', ['their', 'ours', 'his', 'theirs'], 3, 'It belongs to two people, and no noun follows, so we need the stand-alone form “theirs”.');
  q('Identify the correct sentence:', ['Yours is the third seat in the first row.', 'Your is the third seat in the first row.', 'You\'re is the third seat in the first row.', 'Yours seat is the third one in the first row.'], 0, '“Yours” can stand alone as the subject. “Your” needs a noun after it, and “You\'re” means “you are”.');
  q('Replace the underlined words with a possessive pronoun: “<u>My family\'s</u> trip to the mountains was unforgettable.”', ['Ours', 'Our', 'We', 'Us'], 1, 'The speaker is part of the family, and the noun “trip” follows, so we need “Our”.');
  q = S('e6-dash', 'The question is about dashes (—).', 'A dash marks a <b>sudden break</b> in thought. A <b>pair</b> of dashes goes around extra information in the middle of a sentence.');
  q('Where should a dash be placed in this sentence? “The new roof on the house is leaking it was installed only a month ago.”', ['After roof and after house', 'No dash is needed', 'After leaking', 'After installed'], 2, 'The first thought ends at “leaking”. The surprising extra comment starts with “it was installed…”, so the dash goes after “leaking”.');
  q('Where should dashes be placed in this sentence? “The old fence it was strong many years ago looked as if a breeze would blow it over.”', ['After strong only', 'After breeze only', 'No dashes are needed', 'After fence and after ago'], 3, 'The extra information “it was strong many years ago” interrupts the sentence, so it needs a dash before it and a dash after it.');
  q('Where should a dash be placed in this sentence? “Yokiko\'s mother graduated from college when she was eighteen she\'s really a genius.”', ['After eighteen', 'After college', 'After mother', 'No dash is needed'], 0, 'The main sentence ends at “eighteen”. “She\'s really a genius” is a sudden added comment, so the dash goes after “eighteen”.');
  q('How should this sentence be corrected? “The music style I like least—it\'s also my best friend\'s favorite is pop.”', ['Remove the dash after least', 'Put a dash after favorite', 'Put a dash after style', 'No change is needed'], 1, 'The interrupting part is “it\'s also my best friend\'s favorite”. It has a dash before it, so it needs a second dash after “favorite”.');
  q('How should this sentence be corrected? “Miya\'s favorite vegetables are carrots and parsnips apparently she likes root vegetables.”', ['Put dashes after are and parsnips', 'Put a dash after apparently', 'Put a dash after parsnips', 'No change is needed'], 2, 'The first thought ends at “parsnips”. The added comment begins with “apparently”, so the dash goes after “parsnips”.');
  q('Evaluate this sentence: “My mother—she\'s struggling with her eyesight—has to use eyedrops four times a day.”', ['Remove both dashes', 'Remove the dash after eyesight', 'Put a dash after eyedrops', 'No change is needed; the dashes are used correctly'], 3, 'The pair of dashes surrounds the extra information. If you take it out, the sentence still works: My mother has to use eyedrops…');
  q('Which sentence uses dashes correctly to set off a sudden break in thought?', ['She will be gone for one year—less, with luck—before bringing her children.', 'She will be gone—for one year less, with luck before bringing her children.', 'Do you like—the music that is coming from the speaker system?', 'The book—that was written many years ago is hard to understand.'], 0, '“less, with luck” is a sudden extra thought, and it has a dash on each side. Remove it and the sentence still makes sense.');
  q('Which sentence does NOT need a dash because the information flows naturally without a sudden break?', ['Something finally occurred to me I don\'t know if you read your email.', 'Do you like the music that is coming from the speaker system?', 'Anika lost her favorite ring it is a tremendous loss.', 'Gas prices are high right now they are expected to rise.'], 1, 'This question is one smooth thought. Each of the others has two thoughts pushed together, so they need a dash.');
  q('Where should a dash be placed? “The Nelsen family had a reunion two years ago the date marked one hundred years since their arrival.”', ['After family', 'After reunion and after ago', 'After ago', 'No dash is needed'], 2, 'The first thought ends at “ago”. The added explanation starts with “the date marked…”, so the dash goes after “ago”.');
  q('What is the main purpose of using a pair of dashes in the middle of a sentence?', ['To divide a word between syllables at the end of a line', 'To join compound numbers from twenty-one to ninety-nine', 'To replace a period at the end of every question', 'To set off and emphasize supplemental or parenthetical information'], 3, 'A pair of dashes surrounds extra (parenthetical) information. Dividing words and joining numbers are jobs for the hyphen.');
  q = S('e6-hyphen', 'The question is about hyphens (-).', 'Use a hyphen in <b>compound numbers</b> from twenty-one to ninety-nine, in some <b>compound nouns</b> (sister-in-law), and to divide a word <b>between syllables</b> at the end of a line.');
  q('How should this sentence be corrected? “There are twenty five apples in this basket, and we need twice as many.”', ['Insert a hyphen between twenty and five', 'Insert hyphens between twice and as and between as and many', 'Delete the hyphen in co-op', 'No change is needed'], 0, 'Twenty-five is a compound number between twenty-one and ninety-nine, so it needs a hyphen.');
  q('Evaluate this sentence: “My dad, a high-ranking officer in the Army, is an aide-de-camp to a general.”', ['Delete the hyphen in high-ranking', 'No change is needed; all hyphens are correct', 'Delete the hyphens in aide-de-camp', 'Add a hyphen between United and States'], 1, '“High-ranking” is a compound adjective before a noun and “aide-de-camp” is a hyphenated compound noun. Both are correct.');
  q('How should this sentence be corrected? “There are twenty-four horses and ninety two lights around the top of that merry-go-round.”', ['Delete the hyphen between twenty and four', 'Delete the hyphens in merry-go-round', 'Add a hyphen between ninety and two', 'No change is needed'], 2, 'Ninety-two is a compound number, so it needs a hyphen just like twenty-four.');
  q('How should this sentence be corrected? “In the eighteenth-century novel, the young bride moved into the house of her in laws.”', ['Add a hyphen between young and bride', 'Delete the hyphen between eighteenth and century', 'No change is needed', 'Add a hyphen between in and laws'], 3, '“In-laws” is a compound noun that is written with a hyphen.');
  q('Which sentence uses hyphens correctly in compound numbers?', ['The number of keys on a standard piano is eighty-eight.', 'Gregorio\'s grandfather turns sixty five tomorrow morning.', 'The cheese sandwich costs one dollar-and-eighty-five cents.', 'Three days will give you seventy two hours to finish.'], 0, 'Eighty-eight is hyphenated correctly. Sixty-five and seventy-two are missing their hyphens, and “dollar-and-eighty-five” has hyphens that do not belong.');
  q('Which sentence uses hyphens correctly in a compound noun?', ['My sister\'s mother in law takes care of the children.', 'Marcella is the editor-in-chief of our school newspaper.', 'The birthday gift was carefully protected in shrink wrap.', 'Still other troops walked about holding walkie talkies.'], 1, '“Editor-in-chief” is written correctly. The others should be mother-in-law, shrink-wrap and walkie-talkies.');
  q('Which word division at the end of a line follows the correct syllable rule?', ['The farmers\' market has many different v- egetables.', 'Rose has never been that far away from Illi- nois before.', 'Heroes demonstrate admirable qualities such as persever- ance.', 'The Big Dipper is the most familiar of all constellati- ons.'], 2, 'A word is divided only between syllables: per-se-ver-ance. A single letter (v-) cannot be left alone, and “constellati-ons” splits the syllable “tions”.');
  q('Which compound number range always requires a hyphen when written in words?', ['One through ten', 'Eleven through nineteen', 'One hundred through two hundred', 'Twenty-one through ninety-nine'], 3, 'Numbers made of tens + ones, from twenty-one to ninety-nine, are written with a hyphen.');
  q('Choose the correctly hyphenated three-word compound noun:', ['jack-o\'-lantern', 'jack o\'-lantern', 'jack-o\' lantern', 'jack o lantern'], 0, 'All three parts are joined: jack-o\'-lantern has two hyphens.');
  q('Identify the sentence with an INCORRECT hyphen:', ['My sister-in-law has been married for twenty-two years.', 'The cheese sandwich costs one dollar-and-eighty-five cents.', 'The high-rise building has amazing views from the top floor.', 'Eighty-two is my guess for the number of jellybeans in the jar.'], 1, 'Only “eighty-five” should be hyphenated: one dollar and eighty-five cents. The hyphens around “and” are wrong.');
  q('Choose the correctly written sentence:', ['We watched the merry go round spin at the festival.', 'Twenty four students signed up for the science fair.', 'The twenty-four students rode the merry-go-round at the fair.', 'My brother in-law lives in a modern high rise.'], 2, 'Both “twenty-four” and “merry-go-round” are hyphenated correctly. The others are missing hyphens.');
  q('Why is a hyphen used in the word “sister-in-law”?', ['To show an abrupt interruption in thought', 'To divide a word at the end of a paragraph', 'To show possession before a plural noun', 'To join the words of a compound noun into a single unit'], 3, 'The hyphens join three words into one noun. Showing an interruption is the job of a dash.');
  // Part 2F — error correction
  const fix = (k, bad, opts, a, why) => add(k, `Find the mistake and choose the corrected sentence: <b>${bad}</b>`, opts, a, why, 'The sentence has one mistake. We must choose the sentence that corrects it.', 'Read the sentence aloud. Check the pronouns, the commas and the hyphens one by one.');
  fix('e6-dash', 'We’ll go to the beach in the morning and, then we’ll go out for ice cream.', ['We’ll go to the beach in the morning, and then we’ll go out for ice cream.', 'We’ll go to the beach, in the morning and then we’ll go out for ice cream.', 'We’ll go to the beach in the morning and then, we’ll go out for ice cream.', 'We’ll, go to the beach in the morning and then we’ll go out for ice cream.'], 0, 'When “and” joins two complete sentences, the comma goes <b>before</b> “and”, not after it.');
  fix('e6-case', 'Me walk one mile to school every day.', ['Me walks one mile to school every day.', 'I walk one mile to school every day.', 'My walk one mile to school every day.', 'Mine walk one mile to school every day.'], 1, 'The subject of “walk” must be a subject pronoun. “Me” is an object pronoun; the subject form is “I”.');
  fix('e6-case', 'Paula asked they for help.', ['Paula asked their for help.', 'Paula asked theirs for help.', 'Paula asked them for help.', 'Paula asked they’re for help.'], 2, 'After the verb “asked” we need an object pronoun: “them”, not “they”.');
  fix('e6-possessive', 'We dog is a Labrador Retriever.', ['Us dog is a Labrador Retriever.', 'Ours dog is a Labrador Retriever.', 'We’re dog is a Labrador Retriever.', 'Our dog is a Labrador Retriever.'], 3, 'Before the noun “dog” we need a possessive pronoun: “Our”.');
  fix('e6-possessive', 'The clever idea was their.', ['The clever idea was theirs.', 'The clever idea was they.', 'The clever idea was them.', 'The clever idea was their’s.'], 0, 'No noun follows, so we need the stand-alone form “theirs” — with no apostrophe.');
  fix('e6-possessive', 'This notebook is her.', ['This notebook is she.', 'This notebook is hers.', 'This notebook is her’s.', 'This notebook is herself.'], 1, 'No noun follows, so we need the stand-alone form “hers” — with no apostrophe.');
  fix('e6-hyphen', 'The number of miles between here and Boone town is thirty three.', ['The number of miles between here and Boone town is thirtythree.', 'The number of miles between here and Boone town is thirty—three.', 'The number of miles between here and Boone town is thirty-three.', 'The number-of-miles between here and Boone town is thirty three.'], 2, 'Thirty-three is a compound number between twenty-one and ninety-nine, so it needs a hyphen.');
  add('e6-hyphen', 'Look at this sentence from the correction table: <b>The farmers’ market has many different vegetables and fruits.</b> What should be done?', ['Change farmers’ to farmer', 'Add a hyphen between farmers’ and market', 'Add a dash after market', 'Nothing — the sentence is already written correctly'], 3, 'In the answer key this sentence stays exactly the same. “Farmers’” correctly shows the market belongs to many farmers, and no hyphen is needed.', 'We must decide whether this sentence needs a correction.', 'Check the pronouns, the apostrophe and the hyphens one by one.');
  fix('e6-hyphen', 'Gregorio’s grandfather turns sixty five tomorrow.', ['Gregorio’s grandfather turns sixty-five tomorrow.', 'Gregorio’s grand-father turns sixty five tomorrow.', 'Gregorio’s grandfather turns sixtyfive tomorrow.', 'Gregorio’s grandfather turns sixty—five tomorrow.'], 0, 'Sixty-five is a compound number, so it needs a hyphen.');
  fix('e6-hyphen', 'The woman over there is my sister in law.', ['The woman over there is my sister-in law.', 'The woman over there is my sister-in-law.', 'The woman over there is my sister in-law.', 'The woman over-there is my sister in law.'], 1, '“Sister-in-law” is a compound noun. All three words are joined with hyphens.');

  /* ───────── reading ───────── */
  const P1 = { kind: 'text', lang: 'en', fold: 1, title: 'Voices of Change — Youth Environmental Stewards', paras: [
    'Across the globe, middle school students are proving that young people do not have to wait until adulthood to protect the planet. In neighborhoods large and small, student-led green teams are tackling local environmental problems—from overflowing school trash bins to disappearing urban pollinators. Rather than feeling overwhelmed by global climate news, these young stewards focus on practical, measurable actions within their own communities.',
    'At Cedar Ridge Middle School, a sixth-grade science class launched a campaign called “Zero Waste Wednesdays.” Before the project began, students noticed that hundreds of plastic water bottles and uneaten lunches were thrown away each week. Working together, the class assigned specific roles based on each student\'s strengths: artistic students designed colorful posters, analytical students weighed daily trash bags to track progress, and tech-savvy students built a school webpage to publicize their weekly results.',
    'The first month presented unexpected challenges. Some students forgot their reusable bottles, and cafeteria staff initially worried that sorting compost would slow down the lunch line. Instead of giving up, the team listened to feedback, placed clearly labeled recycling stations near every exit, and organized friendly homeroom competitions. Within three months, lunchtime landfill waste dropped by nearly sixty percent.',
    'Beyond cleaner hallways, the project transformed the students themselves. Shy learners who rarely spoke in class discovered confidence when presenting data to the school principal, while energetic students learned the value of patience and teamwork. As their science teacher observed, protecting the environment becomes far more meaningful when every student realizes they have a vital role to play.'] };
  const P2 = { kind: 'text', lang: 'en', fold: 1, title: 'Finding My Own Voice on Stage', paras: [
    'For as long as Maya could remember, people introduced her and her older brother, Tariq, as a matched set. Tariq was the undisputed star of the school debate team—confident, quick-witted, and comfortable speaking before packed auditoriums. Whenever Maya walked into a new classroom, teachers inevitably smiled and asked, “Are you going to be a champion debater just like Tariq?” Maya always nodded politely, though her stomach knotted with quiet frustration.',
    'Although Maya admired her brother deeply, she had no desire to stand at a podium arguing political policies. Her passion lived in quieter, more visual spaces: sketching stage sets in her notebook, experimenting with theatrical lighting, and writing short dramatic monologues. Yet whenever the annual Spring Arts Showcase approached, Maya hesitated to submit her work, afraid that people would compare her efforts to Tariq\'s trophies.',
    'One afternoon, Ms. Alvarez, the drama advisor, noticed Maya sketching intricate backdrop designs during study hall. “We are short a stage manager and set designer for next month\'s showcase,” Ms. Alvarez said, studying Maya\'s detailed drawings of a starry harbor. “Your eye for detail is remarkable. Would you consider leading the visual design crew?” Maya\'s heart raced, caught between her usual self-doubt and a sudden spark of excitement.',
    'Over the next four weeks, Maya poured her energy into painting scenery, coordinating lighting cues, and guiding backstage crew members. On opening night, when the curtain rose to reveal a shimmering harbor bathed in warm amber light, the audience gasped in appreciation. Watching from the wings beside Tariq, who beamed with genuine pride, Maya finally understood that she did not need to follow her brother\'s path to shine—her own distinct voice was more than enough.'] };
  section('Section 3 · Reading comprehension', '📖');
  q = S('e6-read1', 'The question is about Passage 1, an informational text about students who protect the environment.', 'Go back to the passage and find the paragraph that talks about this. The answer must be supported by the text.', P1);
  q('What is the central idea of Passage 1?', ['Middle school students can make a real environmental impact by working together and using their strengths.', 'Cafeteria workers are solely responsible for reducing school trash.', 'Building a website is the only effective way to stop pollution.', 'Environmental problems are too large for young people to solve.'], 0, 'The whole passage shows students solving a real problem as a team, each using a different strength. The other choices are too narrow or say the opposite.');
  q('How did the sixth-grade class at Cedar Ridge Middle School assign project roles?', ['By drawing random names out of a hat', 'Based on each student\'s individual talents and strengths', 'By letting only the fastest readers do the work', 'By asking the principal to choose every role'], 1, 'Paragraph 2 says the class assigned roles “based on each student\'s strengths”: artists made posters, analytical students weighed trash, tech-savvy students built a webpage.');
  q('What happened during the first month of “Zero Waste Wednesdays”?', ['Landfill waste immediately dropped to zero', 'The school canceled the program due to high costs', 'Students sometimes forgot reusable bottles and staff worried about slower lunch lines', 'No students participated in the homeroom competitions'], 2, 'Paragraph 3 lists the challenges: some students forgot their reusable bottles, and cafeteria staff worried that sorting compost would slow the lunch line.');
  q('Which word best describes the students\' reaction when they faced early challenges?', ['Careless and unmotivated', 'Angry and rebellious', 'Jealous and secretive', 'Adaptable and persistent'], 3, 'They did not give up (persistent) and they changed their plan after listening to feedback (adaptable).');
  q('In paragraph 2, the word “publicize” most closely means to _______.', ['share information widely with the community', 'hide data from other classes', 'throw away unused posters', 'criticize cafeteria workers'], 0, 'The students built a webpage so that everyone could see their weekly results. To publicize is to make something widely known.');
  q('According to paragraph 4, how did the project affect shy students?', ['It made them avoid science class altogether', 'It helped them build confidence by presenting data to the principal', 'It forced them to work completely alone', 'It caused them to lose interest in teamwork'], 1, 'Paragraph 4 says shy learners “discovered confidence when presenting data to the school principal”.');
  const TF = ['TRUE', 'FALSE'];
  q = S('e6-read1', 'We must decide whether the statement about Passage 1 is true or false.', 'Find the sentence in the passage that talks about the same thing, and compare every detail.', P1);
  q('True or false? Student-led green teams focus on practical, measurable actions in their local communities.', TF, 0, 'Paragraph 1 says the young stewards “focus on practical, measurable actions within their own communities”.');
  q('True or false? At Cedar Ridge Middle School, tech-savvy students weighed the daily trash bags.', TF, 1, 'The <b>analytical</b> students weighed the trash bags. The tech-savvy students built the school webpage.');
  q('True or false? After three months, lunchtime landfill waste at the school decreased by nearly sixty percent.', TF, 0, 'Paragraph 3 says: “Within three months, lunchtime landfill waste dropped by nearly sixty percent.”');
  q('True or false? The green team ignored feedback from the cafeteria staff and refused to change their plan.', TF, 1, 'The opposite happened: the team “listened to feedback” and added labeled recycling stations.');
  q('True or false? Participating in the conservation project helped students develop both confidence and teamwork.', TF, 0, 'Paragraph 4 says shy learners found confidence and energetic students learned patience and teamwork.');
  q = S('e6-read2', 'The question is about Passage 2, a realistic story about Maya and her brother Tariq.', 'Go back to the story and find the paragraph that talks about this. Think about how Maya feels and why.', P2);
  q('Why did Maya feel frustrated when teachers asked if she would become a debater like Tariq?', ['She disliked her brother and refused to speak to him.', 'She felt pressured to follow her brother\'s path instead of being seen as an individual.', 'She had already lost three debate tournaments.', 'She wanted to transfer to a different school immediately.'], 1, 'People treated Maya and Tariq as “a matched set”. She admired her brother, but she wanted to be seen for herself.');
  q('What were Maya\'s true interests and talents?', ['Playing competitive soccer and running track', 'Memorizing political speeches and debating', 'Sketching stage sets, theatrical lighting, and writing monologues', 'Repairing musical instruments for the school band'], 2, 'Paragraph 2 lists her passions: sketching stage sets, experimenting with theatrical lighting, and writing dramatic monologues.');
  q('Why did Maya hesitate to submit her work to the Spring Arts Showcase in the past?', ['She did not know how to draw or paint.', 'Ms. Alvarez told her the showcase was full.', 'Tariq asked her not to participate.', 'She feared being compared to Tariq and his trophies.'], 3, 'Paragraph 2 says she was “afraid that people would compare her efforts to Tariq\'s trophies”.');
  q('What role did Ms. Alvarez offer Maya for the Spring Arts Showcase?', ['Stage manager and set designer', 'Lead debate speaker', 'Ticket seller at the entrance', 'Orchestra conductor'], 0, 'Ms. Alvarez says, “We are short a stage manager and set designer,” and asks Maya to lead the visual design crew.');
  q('How did Tariq react on opening night when the curtain rose?', ['He felt jealous of Maya\'s success.', 'He beamed with genuine pride while standing beside her.', 'He left the auditorium before the show started.', 'He criticized the lighting cues.'], 1, 'Paragraph 4 says Maya watched from the wings “beside Tariq, who beamed with genuine pride”.');
  q('What is the main theme of Passage 2?', ['Siblings should always compete for the same awards.', 'Stage design is much easier than public speaking.', 'Embracing your own unique talents helps you build an authentic identity.', 'Teachers should choose hobbies for their students.'], 2, 'Maya learns she does not need to follow her brother\'s path to shine. Her own talents are enough — that is the lesson (theme) of the story.');
  q = S('e6-read2', 'We must decide whether the statement about Passage 2 is true or false.', 'Find the sentence in the story that talks about the same thing, and compare every detail.', P2);
  q('True or false? Maya\'s older brother, Tariq, was a confident star on the school debate team.', TF, 0, 'Paragraph 1 calls Tariq “the undisputed star of the school debate team — confident, quick-witted”.');
  q('True or false? Maya secretly wanted to win more debate trophies than Tariq.', TF, 1, 'Maya “had no desire to stand at a podium”. She was not interested in debating at all.');
  q('True or false? Ms. Alvarez noticed Maya\'s talent after seeing her detailed backdrop sketches in study hall.', TF, 0, 'Paragraph 3 says Ms. Alvarez “noticed Maya sketching intricate backdrop designs during study hall”.');
  q('True or false? On opening night, the audience reacted negatively to Maya\'s harbor scenery.', TF, 1, 'The audience “gasped in appreciation” — they loved it.');
  q('True or false? By the end of the story, Maya realizes she can shine by following her own distinct interests.', TF, 0, 'The last sentence says “her own distinct voice was more than enough”.');

  /* ───────── literature ───────── */
  section('Section 4 · Literature (Unit 2 selections)', '🎭');
  q = S('e6-lit', 'The question is about one of the Unit 2 selections we read in class.', 'Remember the story or poem: who is it about, what is the problem, and what is the lesson?');
  q('In “A Role to Play,” what subject did Mrs. Jesky teach, and what was the topic of the new unit?', ['She taught science, and the new unit was about the environment and conservation.', 'She taught history, and the new unit was about the Renaissance.', 'She taught English, and the new unit was about poetry.', 'She taught art, and the new unit was about photography.'], 0, 'Mrs. Jesky is the science teacher, and her new unit is about the environment and how to conserve resources.');
  q('What specific role did Mrs. Jesky assign Bryan for the science project, and what was his job?', ['Foreman — to direct the workers in the field', 'Webmaster — to put his group\'s conservation ideas onto a website', 'Poster designer — to paint the recycling posters', 'Speaker — to present the project to the principal'], 1, 'Bryan knew how to build websites, so she made him webmaster. His job was to put the group\'s conservation ideas online.');
  q('What is the main lesson students learn from Bryan\'s experience in “A Role to Play”?', ['Group projects should always be avoided.', 'Only the teacher can solve a student\'s problems.', 'Recognizing your personal strengths and accepting encouragement can help you overcome self-doubt.', 'Websites are more important than teamwork.'], 2, 'Bryan is nervous because of a past mistake, but with encouragement he uses what he is good at. The lesson is to trust your strengths.');
  q('In “The Circuit,” why did Francisco feel sad when he heard Ito yell “Ya esora” at the end of strawberry season?', ['He had lost his job to another worker.', 'He did not understand what the words meant.', 'He wanted to keep working late every night.', 'He knew it meant strawberry season was over and his family would have to move again.'], 3, 'The end of the harvest meant the family had to pack up and travel to the next camp on the circuit.');
  q('What did Papá find behind the rear seat of the Carcachita that made him think the previous owner was an important man?', ['A blue necktie', 'A gold watch', 'A leather wallet', 'A business card'], 0, 'Papá found a blue necktie behind the rear seat and decided the owner must have been an important man.');
  q('What shocking sight did Francisco see when he opened the door to his family\'s shack at the end of the story?', ['His teacher, Mr. Lema, waiting with a trumpet', 'Everything the family owned was neatly packed in cardboard boxes because they had to move again', 'A new car parked inside the shack', 'The shack was completely empty and his family had gone'], 1, 'Just when Francisco was excited about school and music lessons, he saw the packed cardboard boxes. The family was moving again.');
  q('In “Personal Statement: Individual Twin,” what musical instruments did the author learn instead of his twin sister Rachel\'s violin?', ['The piano and the drums', 'The flute and the cello', 'The trumpet and the guitar', 'The violin and the viola'], 2, 'To be different from his twin, who played the violin, he learned the trumpet and the guitar.');
  q('Which activities or clubs helped the author of “Individual Twin” build his own individual identity?', ['Debate team and chess club', 'Swimming, cooking and the school band', 'Stage design and theatrical lighting', 'Landscape photography, fashion, fitness, the National Honor Society and UNICEF'], 3, 'He names landscape photography, fashion, fitness, the National Honor Society (NHS) and UNICEF as the things that made him his own person.');
  q('What was the author rebelling against in “Personal Statement: Individual Twin”?', ['The idea that being a twin meant lacking an independent, unique identity', 'The rule that twins must attend the same school', 'His parents\' choice of musical instrument', 'His sister\'s better grades'], 0, 'People assumed twins were the same person. He wanted to show that he had his own identity.');
  q('Where was Langston Hughes raised, and where did he spend time with his father?', ['He was raised in Harlem and spent time with his father in Paris.', 'He was raised in the Midwest and spent time with his father in Mexico.', 'He was raised in the South and spent time with his father in Cuba.', 'He was raised in California and spent time with his father in Canada.'], 1, '“Shakespeare in Harlem” tells us Hughes grew up in the Midwest and spent time with his father in Mexico.');
  q('Why did Langston Hughes earn the famous nickname “Shakespeare in Harlem”?', ['Because he acted in Shakespeare\'s plays in Harlem', 'Because he was born in the same town as Shakespeare', 'Because he was a prolific poet, playwright, novelist, and autobiographer whose memorable lines influenced many writers', 'Because he translated Shakespeare into Spanish'], 2, 'Like Shakespeare, Hughes wrote a huge amount in many forms — he was prolific — and other writers were influenced by his lines.');
  q('What message does the mother give her son at the end of “Mother to Son”?', ['Life is a crystal stair, so climbing is easy.', 'He should rest on the landings as long as he likes.', 'He should turn back when the stairs get dark.', 'Never turn back, sit down on the steps, or give up — keep climbing despite hardships.'], 3, 'The mother says her life “ain\'t been no crystal stair”, but she is still climbing — and she tells her son to keep climbing too.');

  /* ───────── lessons ───────── */
  const lessons = [
    vocabLesson(1, 'e6-vocab1', 'Vocabulary 1: A Role to Play & The Circuit', 'Words from the first two selections of Unit 2.', 'These words describe Bryan\'s feelings in “A Role to Play” and Francisco\'s life in “The Circuit”.'),
    vocabLesson(2, 'e6-vocab2', 'Vocabulary 2: Individual Twin & Shakespeare in Harlem', 'Academic words about identity and writing.', 'These words come from “Personal Statement: Individual Twin” and “Shakespeare in Harlem”.'),
    vocabLesson(3, 'e6-vocab3', 'Vocabulary 3: Mother to Son & selection terms', 'Words about the staircase poem and people\'s jobs.', 'These words come from “Mother to Son” and from the selections about work and school.'),
    {
      id: 'e6-antecedent', icon: '🔗', title: 'Pronouns and antecedents', intro: 'A pronoun must clearly match the noun it replaces.',
      blocks: [
        { h: 'Antecedent', p: 'The <b>antecedent</b> is the noun a pronoun stands for.<br><i>My <u>teacher</u> came. <b>She</b> led me into her room.</i> → “She” = teacher.' },
        { v: pics([P('👤', 'One thing or person', 'he, she, it'), P('👥', 'More than one', 'they, their')]) },
        { h: 'Agreement', p: 'Match <b>number</b>: <i>The Renaissance… <b>It</b> lasted…</i> / <i>Achievements… <b>They</b> made…</i><br>Match <b>gender</b>: <i>My sister… <b>She</b> attends…</i> / <i>Mr. Umber… <b>He</b> lived…</i>' },
        { h: 'Vague pronouns', p: '<i>Andrea and her sister baked bread. <b>She</b> had a special talent.</i> — Who is “she”? It is not clear.<br>Fix it by naming the person: <i><b>Her sister</b> had a special talent for it.</i>' },
        { tip: 'Cover the pronoun and ask: “Who or what exactly?” If two nouns could fit, the pronoun is vague.' }
      ],
      gen: pool([
        ['“The boys lost ___ ball.”', 'their', ['its', 'his', 'her'], '“Boys” is plural, so we use “their”.'],
        ['“The cat licked ___ paw.”', 'its', ['their', 'it\'s', 'his or her'], 'One animal → “its” (no apostrophe).'],
        ['“Mrs. Khan teaches art. ___ is very patient.”', 'She', ['He', 'It', 'They'], 'Mrs. Khan is one woman, so “She”.'],
        ['“The books are heavy. ___ are on the top shelf.”', 'They', ['It', 'He', 'She'], '“Books” is plural, so “They”.'],
        ['What is an antecedent?', 'the noun a pronoun stands for', ['a verb in the past tense', 'a kind of punctuation', 'the last word in a sentence'], 'The antecedent is the noun that the pronoun replaces.'],
        ['“Omar told Sami that <u>he</u> had won.” What is the problem?', 'The pronoun is vague.', ['The verb is wrong.', 'A comma is missing.', 'There is no subject.'], '“He” could be Omar or Sami, so it is unclear.'],
        ['“Maria forgot ___ umbrella.”', 'her', ['their', 'its', 'his'], 'Maria is one girl, so “her”.'],
        ['“The museum opened ___ doors at nine.”', 'its', ['their', 'his', 'it\'s'], 'A museum is one thing, so “its”.']
      ])
    },
    {
      id: 'e6-case', icon: '↔️', title: 'Subject and object pronouns', intro: 'Choose the right form: I or me, they or them.',
      blocks: [
        { h: 'Two cases', p: '<b>Subject pronouns</b> do the action: I, you, he, she, it, we, they.<br><b>Object pronouns</b> receive the action or follow a preposition: me, you, him, her, it, us, them.' },
        { v: pics([P('🏃', 'Subject', 'I · he · she · we · they'), P('🎯', 'Object', 'me · him · her · us · them')]) },
        { h: 'Examples', p: '<i><b>She</b> practices the violin.</i> (subject)<br><i>Dad invited <b>her</b>.</i> (object of a verb)<br><i>There were threats against <b>me</b>.</i> (object of the preposition “against”)' },
        { h: 'Groups', p: 'A group with “I” → <b>We</b>. A group with “me” → <b>us</b>.<br>After “between”, use object pronouns: <i>between you and <b>me</b></i>.' },
        { tip: 'Take the other person out and test it: “Mom drove <s>Kay and</s> me” sounds right, so “me” is correct.' }
      ],
      gen: pool([
        ['“___ went to the park.”', 'They', ['Them', 'Their', 'Theirs'], 'The subject of “went” needs a subject pronoun: They.'],
        ['“The coach chose ___ for the team.”', 'him', ['he', 'his', 'they'], 'After the verb “chose” we need an object pronoun: him.'],
        ['“Sara and ___ made a poster.”', 'I', ['me', 'mine', 'my'], 'It is part of the subject, so we use “I”.'],
        ['“Please give the book to Ali and ___.”', 'me', ['I', 'my', 'mine'], 'After the preposition “to” we need an object pronoun: me.'],
        ['“Between you and ___, this is easy.”', 'me', ['I', 'we', 'my'], '“Between” is a preposition, so it takes “me”.'],
        ['Replace “Omar and I”: “___ are in the same class.”', 'We', ['Us', 'Them', 'Our'], 'A group that includes “I” becomes “We”.'],
        ['Replace “the children”: “The teacher thanked ___.”', 'them', ['they', 'their', 'theirs'], 'They receive the action, so we use “them”.'],
        ['Which sentence is correct?', 'She gave us the tickets.', ['Her gave us the tickets.', 'She gave we the tickets.', 'Her gave we the tickets.'], '“She” is the subject and “us” is the object.']
      ])
    },
    {
      id: 'e6-possessive', icon: '🔑', title: 'Possessive pronouns', intro: 'Words that show who owns something.',
      blocks: [
        { h: 'Two forms', p: '<b>Before a noun:</b> my, your, his, her, its, our, their — <i><b>their</b> kittens</i><br><b>Standing alone:</b> mine, yours, his, hers, ours, theirs — <i>The gloves were <b>hers</b>.</i>' },
        { v: pics([P('📓', 'her notebook', 'before a noun'), P('✋', 'It is hers.', 'stands alone')]) },
        { h: 'No apostrophes', p: 'Possessive pronouns <b>never</b> have an apostrophe: hers, theirs, ours, yours, its.<br><b>its</b> = belonging to it · <b>it\'s</b> = it is<br><b>your</b> = belonging to you · <b>you\'re</b> = you are' },
        { tip: 'Is there a noun right after the gap? Yes → our, their, her. No → ours, theirs, hers.' }
      ],
      gen: pool([
        ['“This is ___ pencil.”', 'my', ['mine', 'me', 'I'], 'A noun follows, so we use “my”.'],
        ['“This pencil is ___.”', 'mine', ['my', 'me', 'I'], 'No noun follows, so we use “mine”.'],
        ['“The dog wagged ___ tail.”', 'its', ['it\'s', 'their', 'it'], '“Its” shows belonging. “It\'s” means “it is”.'],
        ['“Those bikes are ___.”', 'theirs', ['their', 'they', 'their\'s'], 'No noun follows, so we use “theirs” — with no apostrophe.'],
        ['“Is this ___ coat?”', 'your', ['yours', 'you\'re', 'you'], 'A noun follows, so we use “your”.'],
        ['“The blue house is ___.”', 'ours', ['our', 'we', 'us'], 'No noun follows, so we use “ours”.'],
        ['Which sentence is correct?', 'The idea was hers.', ['The idea was her.', 'The idea was her\'s.', 'The idea was she.'], 'The stand-alone form is “hers”, with no apostrophe.'],
        ['“We painted ___ classroom.”', 'our', ['ours', 'us', 'we'], 'A noun follows, so we use “our”.']
      ])
    },
    {
      id: 'e6-dash', icon: '➖', title: 'Dashes', intro: 'The long mark for a sudden break in thought.',
      blocks: [
        { h: 'One dash', p: 'Use a dash (—) when a sentence suddenly <b>breaks off</b> into an added comment.<br><i>The new roof is leaking<b>—</b>it was installed only a month ago.</i>' },
        { v: pics([P('➖', 'One dash', 'a sudden added comment at the end'), P('↔️', 'Two dashes', 'extra information in the middle')]) },
        { h: 'A pair of dashes', p: 'Use two dashes around extra information in the <b>middle</b> of a sentence.<br><i>My mother<b>—</b>she\'s struggling with her eyesight<b>—</b>has to use eyedrops.</i>' },
        { h: 'The test', p: 'Take out the words between the dashes. The sentence that is left must still make sense: <i>My mother has to use eyedrops.</i> ✔' },
        { tip: 'A dash (—) is long and separates ideas. A hyphen (-) is short and joins words.' }
      ],
      gen: pool([
        ['Where does the dash go? “I finally found my keys they were in my pocket.”', 'after keys', ['after finally', 'after were', 'no dash is needed'], 'The first thought ends at “keys”; the added comment follows.'],
        ['Where do the dashes go? “My uncle he is a pilot travels every week.”', 'after uncle and after pilot', ['after he only', 'after travels only', 'no dashes are needed'], '“He is a pilot” interrupts the sentence, so it needs a dash on each side.'],
        ['What does a pair of dashes do?', 'sets off extra information in the middle of a sentence', ['joins compound numbers', 'divides a word at the end of a line', 'ends a question'], 'Dashes surround extra, interrupting information.'],
        ['Which sentence uses dashes correctly?', 'Our dog—a noisy little terrier—barked all night.', ['Our dog a noisy—little terrier barked all night.', 'Our—dog a noisy little terrier barked all night.', 'Our dog a noisy little terrier—barked—all night.'], 'Remove the part between the dashes and the sentence still works.'],
        ['Which sentence does NOT need a dash?', 'Do you like the book that I gave you?', ['The bus was late it broke down.', 'Lina won the race she trained for months.', 'The cake was gone someone ate it.'], 'It is one smooth thought with no sudden break.'],
        ['Which mark shows a sudden break in thought?', 'a dash', ['a hyphen', 'an apostrophe', 'a colon'], 'A dash marks a sudden break.'],
        ['Where does the dash go? “The test is tomorrow I have not studied yet.”', 'after tomorrow', ['after test', 'after have', 'no dash is needed'], 'The added comment starts with “I have not studied yet”.'],
        ['“The old bridge—it was built in 1900 is closing.” What is missing?', 'a dash after 1900', ['a dash after old', 'a hyphen in bridge', 'nothing'], 'The interrupting part needs a second dash to close it.']
      ])
    },
    {
      id: 'e6-hyphen', icon: '🔗', title: 'Hyphens', intro: 'The short mark that joins words.',
      blocks: [
        { h: 'Compound numbers', p: 'Write a hyphen in numbers from <b>twenty-one</b> to <b>ninety-nine</b>: thirty-three, sixty-five, eighty-eight.' },
        { v: pics([P('🔢', 'twenty-four', 'compound number'), P('👨‍👩‍👧', 'sister-in-law', 'compound noun'), P('🎠', 'merry-go-round', 'compound noun'), P('🎃', 'jack-o\'-lantern', 'compound noun')]) },
        { h: 'Compound nouns', p: 'Some nouns are joined with hyphens: sister-in-law, editor-in-chief, merry-go-round, walkie-talkie, high-rise.' },
        { h: 'Dividing a word', p: 'At the end of a line, divide a word only <b>between syllables</b>: persever-ance ✔ &nbsp; v-egetables ✘ &nbsp; constellati-ons ✘' },
        { tip: 'Only the number part takes a hyphen: one dollar and eighty-five cents — never “dollar-and-eighty-five”.' }
      ],
      gen: pool([
        ['Which number is written correctly?', 'forty-two', ['forty two', 'fortytwo', 'forty—two'], 'Numbers from twenty-one to ninety-nine take a hyphen.'],
        ['Which is written correctly?', 'mother-in-law', ['mother in law', 'mother-in law', 'mother in-law'], 'All three words are joined with hyphens.'],
        ['Which numbers need a hyphen when written in words?', 'twenty-one to ninety-nine', ['one to ten', 'eleven to nineteen', 'one hundred to two hundred'], 'Compound numbers from twenty-one to ninety-nine take a hyphen.'],
        ['Which sentence is correct?', 'There are fifty-six seats on the bus.', ['There are fifty six seats on the bus.', 'There are fifty-six-seats on the bus.', 'There-are fifty six seats on the bus.'], 'Fifty-six is a compound number.'],
        ['Which word is divided correctly at the end of a line?', 'com- puter', ['c- omputer', 'compute- r', 'comp- uter'], 'Divide between syllables: com-pu-ter. A single letter cannot stand alone.'],
        ['What does a hyphen do in “editor-in-chief”?', 'joins the words of a compound noun', ['shows a sudden break', 'shows possession', 'ends the sentence'], 'The hyphens make the three words one noun.'],
        ['Which sentence has an INCORRECT hyphen?', 'It costs two dollars-and-ten cents.', ['She is twenty-nine.', 'My brother-in-law is a pilot.', 'We rode the merry-go-round.'], 'The hyphen around “and” does not belong.'],
        ['Which is written correctly?', 'ninety-nine', ['ninety nine', 'ninetynine', 'ninety—nine'], 'It is a compound number, so it takes a hyphen.']
      ])
    },
    {
      id: 'e6-read1', icon: '🌍', title: 'Reading: Voices of Change', intro: 'An informational text about students protecting the planet.',
      blocks: [
        { h: 'Read the passage', p: 'Read it twice. The first time for the big picture, the second time for details.' },
        { v: Object.assign({}, P1, { fold: 0 }) },
        { h: 'Central idea', p: 'The <b>central idea</b> is the most important point of the whole text: middle school students can make a real environmental impact by working together and using their strengths.' },
        { v: pics([P('🎨', 'Artistic students', 'designed posters'), P('⚖️', 'Analytical students', 'weighed the trash bags'), P('💻', 'Tech-savvy students', 'built a webpage')]) },
        { h: 'Problem and solution', p: '<b>Problems:</b> forgotten bottles, worried cafeteria staff.<br><b>Solutions:</b> listened to feedback, labeled recycling stations, homeroom competitions.<br><b>Result:</b> landfill waste dropped by nearly 60% in three months.' },
        { tip: 'For true/false questions, check every detail. One wrong word (like “tech-savvy” instead of “analytical”) makes the statement false.' }
      ],
      gen: pool([
        ['What is a central idea?', 'the most important point of the whole text', ['one small detail', 'the title of a paragraph', 'the last sentence only'], 'The central idea covers the whole text.'],
        ['What was the campaign at Cedar Ridge Middle School called?', 'Zero Waste Wednesdays', ['Green Team Fridays', 'Clean Hallway Mondays', 'Recycle Right Tuesdays'], 'Paragraph 2 names it “Zero Waste Wednesdays”.'],
        ['Who designed the colorful posters?', 'artistic students', ['analytical students', 'tech-savvy students', 'cafeteria staff'], 'Roles matched strengths: artists made posters.'],
        ['What did the team do when problems appeared?', 'listened to feedback and changed the plan', ['gave up', 'blamed the cafeteria staff', 'hid the results'], 'They listened, added recycling stations and held competitions.'],
        ['By how much did landfill waste drop?', 'nearly sixty percent', ['nearly ten percent', 'exactly one hundred percent', 'about thirty percent'], 'Paragraph 3 says “nearly sixty percent”.'],
        ['What kind of text is “Voices of Change”?', 'informational text', ['poetry', 'fantasy', 'drama'], 'It gives real facts about a real-world topic.'],
        ['“Stewards” of the planet are people who ___.', 'take care of it', ['sell it', 'ignore it', 'fear it'], 'A steward looks after something.'],
        ['What did shy students gain from the project?', 'confidence', ['trophies', 'money', 'new bottles'], 'Paragraph 4: they discovered confidence when presenting data.']
      ])
    },
    {
      id: 'e6-read2', icon: '🎭', title: 'Reading: Finding My Own Voice on Stage', intro: 'A realistic story about being yourself.',
      blocks: [
        { h: 'Read the story', p: 'As you read, notice how Maya feels at the start and how she feels at the end.' },
        { v: Object.assign({}, P2, { fold: 0 }) },
        { h: 'Characters', p: '<b>Maya</b> — loves stage design, lighting and writing; doubts herself.<br><b>Tariq</b> — her older brother, star of the debate team.<br><b>Ms. Alvarez</b> — the drama advisor who notices Maya\'s talent.' },
        { v: pics([P('😟', 'Beginning', 'compared to her brother'), P('✏️', 'Middle', 'asked to lead the design crew'), P('🌟', 'End', 'proud of her own voice')]) },
        { h: 'Theme', p: 'The <b>theme</b> is the lesson of the story: embracing your own unique talents helps you build an authentic identity.' },
        { tip: 'A theme is a full idea about life, not one word. Not “talent” but “your own talents are enough”.' }
      ],
      gen: pool([
        ['What is the theme of a story?', 'the lesson or message about life', ['the place where it happens', 'the name of the main character', 'the first sentence'], 'The theme is what the story teaches.'],
        ['Who is the star of the debate team?', 'Tariq', ['Maya', 'Ms. Alvarez', 'the principal'], 'Tariq is Maya\'s older brother and the debate star.'],
        ['What does Maya love doing?', 'sketching stage sets', ['debating', 'playing soccer', 'repairing instruments'], 'Her passion is visual: sets, lighting and monologues.'],
        ['Who notices Maya\'s drawings?', 'Ms. Alvarez', ['Tariq', 'the audience', 'her mother'], 'The drama advisor sees her sketches in study hall.'],
        ['How does the audience react to the harbor scene?', 'They gasp in appreciation.', ['They leave early.', 'They laugh at it.', 'They stay silent and bored.'], 'They love it — they gasp in appreciation.'],
        ['How does Maya change in the story?', 'from self-doubt to confidence', ['from happy to angry', 'from brave to afraid', 'she does not change'], 'She starts unsure and ends proud of her own voice.'],
        ['What kind of text is this?', 'realistic fiction', ['informational text', 'a poem', 'a biography'], 'It is a made-up story that could really happen.'],
        ['“Her stomach knotted with quiet frustration.” How did Maya feel?', 'upset but hiding it', ['excited', 'sleepy', 'hungry'], 'She nodded politely but felt frustrated inside.']
      ])
    },
    {
      id: 'e6-lit', icon: '📖', title: 'Literature: Unit 2 selections', intro: 'The five texts of “You and Me”.',
      blocks: [
        { v: pics([P('💻', 'A Role to Play', 'Bryan, webmaster'), P('🍓', 'The Circuit', 'Francisco, moving again'), P('👫', 'Individual Twin', 'his own identity'), P('✍️', 'Shakespeare in Harlem', 'Langston Hughes'), P('🪜', 'Mother to Son', 'keep climbing')]) },
        { h: 'A Role to Play', p: 'Mrs. Jesky teaches <b>science</b>; the new unit is about the <b>environment and conservation</b>. Nervous Bryan becomes <b>webmaster</b> and puts his group\'s ideas on a website. <b>Lesson:</b> know your strengths and accept encouragement.' },
        { h: 'The Circuit', p: 'Francisco\'s family are migrant farm workers. “<b>Ya esora</b>” means strawberry season is over and they must move. Papá finds a <b>blue necktie</b> in the old car, the Carcachita. At the end, Francisco finds everything packed in <b>cardboard boxes</b>.' },
        { h: 'Personal Statement: Individual Twin', p: 'The author is a twin. His sister Rachel plays the violin, so he learns the <b>trumpet and guitar</b>. Photography, fashion, fitness, NHS and UNICEF help him build his own identity. He rebels against the idea that a twin has <b>no unique identity</b>.' },
        { h: 'Shakespeare in Harlem', p: 'Langston Hughes was raised in the <b>Midwest</b> and spent time with his father in <b>Mexico</b>. He was a <b>prolific</b> poet, playwright, novelist and autobiographer.' },
        { h: 'Mother to Son', p: 'A mother tells her son that life “ain\'t been no <b>crystal stair</b>” — it had splinters and dark landings. Her message: <b>never turn back, never sit down, keep climbing</b>.' },
        { tip: 'All five texts share one idea: discovering who you are and not giving up.' }
      ],
      gen: pool([
        ['Who wrote “Mother to Son”?', 'Langston Hughes', ['Francisco Jiménez', 'Mrs. Jesky', 'William Shakespeare'], 'The poem is by Langston Hughes.'],
        ['In “Mother to Son”, what does the staircase stand for?', 'life', ['a school', 'a real house', 'a mountain'], 'The stair is a metaphor for the mother\'s life.'],
        ['What kind of workers are Francisco\'s family in “The Circuit”?', 'migrant farm workers', ['teachers', 'website designers', 'shopkeepers'], 'They move from one harvest camp to the next.'],
        ['What is the Carcachita?', 'the family\'s old car', ['Francisco\'s school', 'a strawberry field', 'a musical instrument'], 'Carcachita is the name Papá gives the old car.'],
        ['What instrument does Rachel play in “Individual Twin”?', 'the violin', ['the trumpet', 'the guitar', 'the piano'], 'Rachel plays the violin; her twin chose different instruments.'],
        ['Why is Bryan nervous in “A Role to Play”?', 'He worries about letting his group down again.', ['He forgot his homework.', 'He is new at the school.', 'He dislikes science.'], 'A past group project went badly, so he is afraid it will happen again.'],
        ['What does “prolific” tell us about Langston Hughes?', 'He wrote a great deal.', ['He wrote very slowly.', 'He wrote only one book.', 'He never published.'], 'Prolific means producing a lot of work.'],
        ['What is the theme shared by the Unit 2 selections?', 'discovering who you are and not giving up', ['winning every competition', 'travelling the world', 'avoiding hard work'], 'Each text is about identity and perseverance.']
      ])
    },
    {
      id: 'e6-writing', icon: '✍️', title: 'Writing: personal narrative and reflective essay', intro: 'Plan and write 2 to 3 paragraphs (120–160 words).',
      blocks: [
        { h: 'The task', p: 'Choose <b>one</b> topic:<br><b>Topic 1 — Overcoming Self-Doubt and Playing Your Role:</b> a time you felt nervous about a new challenge, the support you received, and the lesson you learned.<br><b>Topic 2 — What Makes Me, Me:</b> the qualities, hobbies and values that make you unique.' },
        { v: pics([P('1️⃣', 'Paragraph 1', 'the challenge and how you felt'), P('2️⃣', 'Paragraph 2', 'what changed and who helped'), P('3️⃣', 'Paragraph 3', 'the lesson you learned')]) },
        { h: 'You must include', p: '✅ At least <b>three vocabulary words</b> from Section One<br>✅ Correct <b>pronouns</b><br>✅ A <b>dash</b> or a <b>hyphen</b> used accurately' },
        { h: 'Model response (Topic 1)', p: 'At the beginning of sixth grade, I felt extremely <b>nervous</b> when our teacher announced a community conservation project. Remembering a past presentation that had gone <b>erratically</b>, I walked <b>hesitantly</b> into class, <b>preoccupied</b> with the fear of letting my teammates down. That initial worry felt completely <b>unwelcome</b>, and I doubted whether I had any useful skills to contribute.<br><br>Everything changed when my group noticed my talent for drawing and digital design—an <b>attribute</b> I had practiced for years. I volunteered to serve as our team\'s <b>webmaster</b> and poster designer so we could <b>publicize</b> our recycling campaign across the school. Working together, each teammate used their strengths, and our project won first place for <b>merit</b>.<br><br>Through this experience, I learned to <b>savor</b> challenges instead of fearing them. Everyone has a unique role to play, and confidence grows when we trust our abilities.' },
        { tip: 'Plan first: challenge → support → lesson. Then count your vocabulary words before you finish.' }
      ],
      gen: pool([
        ['How long should the response be?', '2 to 3 paragraphs, 120–160 words', ['one sentence', 'exactly 500 words', 'a full page with no paragraphs'], 'The directions ask for 2 to 3 paragraphs of 120–160 words.'],
        ['How many vocabulary words from Section One must you include?', 'at least three', ['none', 'exactly one', 'at least ten'], 'The directions say at least three.'],
        ['What belongs in the last paragraph of a personal narrative?', 'the lesson you learned', ['a list of classmates', 'the title again', 'a new, different story'], 'A narrative ends with a reflection: what you learned.'],
        ['Which sentence uses a dash correctly?', 'My group noticed my talent for drawing—an attribute I had practiced for years.', ['My group—noticed my talent for drawing an attribute I had practiced for years.', 'My group noticed—my talent for drawing an attribute I had practiced.', 'My—group noticed my talent for drawing.'], 'The dash adds an extra comment at the end.'],
        ['Which sentence uses vocabulary from the unit correctly?', 'I walked hesitantly into class.', ['I walked prolific into class.', 'I walked anthology into class.', 'I walked fabric into class.'], 'Hesitantly means slowly and nervously, which fits.'],
        ['What does a personal narrative tell?', 'a true story about yourself', ['facts about a country', 'how to bake a cake', 'a made-up fantasy'], 'It is your own experience, told in the first person.'],
        ['Which pronoun should a personal narrative mostly use?', 'I', ['it', 'they', 'you'], 'You are telling your own story, so you write “I”.']
      ])
    }
  ];

  D[6].subjects.english = { id: 'english', title: 'English', icon: '📘', examTitle: 'First Semester Final Revision Worksheet', lessons, exam, sections };
})();
