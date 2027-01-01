/* Asir Peaks Academy — English, Grade 4 (First Semester Revision). */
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
  // S(lesson, what the question asks, how to think) → builder(question, options, index of answer, why)
  const S = (k, ask, tip) => (q, opts, a, why) => { exam.push({ k, t: 'mcq', q, opts, a, ex: why, sol: { ask, steps: [tip, why, `So the answer is: <b>${opts[a]}</b>`] } }); sections[sections.length - 1].to = exam.length; };

  /* ───────── lessons ───────── */
  const LONGI = { igh: ['slight', 'sigh', 'might', 'bright', 'night'], y: ['sly', 'pry', 'spy', 'shy', 'fly'], ie: ['die', 'pies', 'tie', 'lie'], i_e: ['prime', 'slice', 'file', 'drive', 'wipe', 'pride'], i: ['minding', 'kind', 'wild', 'find'] };
  const VOC = [['compassionate', 'kind and caring', '🤗'], ['funds', 'money collected for a purpose', '💰'], ['innovative', 'new and creative', '💡'], ['routine', 'things you do in the same order every day', '🔁'], ['enterprise', 'a business or a big project', '🏢'], ['process', 'a set of steps to do something', '🪜'], ['exceptional', 'much better than usual', '🌟'], ['undertaking', 'a big job or task', '🧗']];
  const lessons = [
    {
      id: 'en-plot', icon: '🎭', title: 'Plot: conflict and resolution', intro: 'Every story has a problem and a way it gets solved.',
      blocks: [
        { h: 'Conflict', p: 'The <b>conflict</b> is the problem in a story. It is what the main character must face or solve.' },
        { v: pics([P('😟', 'Conflict', 'the problem'), P('💬', 'Events', 'what the character does'), P('😊', 'Resolution', 'how it is solved')]) },
        { h: 'Resolution', p: 'The <b>resolution</b> is the way the conflict is solved. It usually comes near the end of the story.' },
        { h: 'The Talent Show', p: '<b>Conflict:</b> Maura does not want to do an act with her friend Tina, but she is afraid to tell her.<br><b>Advice:</b> Her grandmother tells her to be honest about how she feels.<br><b>Resolution:</b> Maura calls Tina and says she wants to do her act alone.' },
        { tip: 'To find the conflict, ask: "What is the character worried about?" To find the resolution, ask: "How does it end?"' }
      ],
      gen: pool([
        ['What do we call the problem in a story?', 'the conflict', ['the setting', 'the title', 'the heading'], 'The conflict is the problem the character must solve.'],
        ['What do we call the way a story problem is solved?', 'the resolution', ['the conflict', 'the dialogue', 'the setting'], 'The resolution is how the conflict is solved.'],
        ['Where does the resolution usually come in a story?', 'near the end', ['in the title', 'in the first sentence', 'in the pictures'], 'First comes the problem, then the events, and the solution comes near the end.'],
        ['In "The Talent Show", who is Maura afraid to talk to?', 'Tina', ['her grandmother', 'her teacher', 'Lucas'], 'Maura is afraid to tell her friend Tina the truth.'],
        ['What does Maura\'s grandmother tell her to do?', 'tell Tina how she feels', ['stay home from the show', 'stop being friends with Tina', 'cancel the show'], 'Her grandmother advises her to be honest with Tina.'],
        ['Sam wants to play football, but it is raining. Which part of a plot is this?', 'the conflict', ['the resolution', 'the setting only', 'the title'], 'It is a problem, so it is the conflict.'],
        ['Sam decides to play a board game indoors instead. Which part of a plot is this?', 'the resolution', ['the conflict', 'the heading', 'the dialogue'], 'It solves the problem, so it is the resolution.'],
        ['Which question helps you find the conflict?', 'What is the character worried about?', ['How many pages are there?', 'Who printed the book?', 'What colour is the cover?'], 'The conflict is the character\'s problem or worry.']
      ])
    },
    {
      id: 'en-dialogue', icon: '💬', title: 'Dialogue and inference', intro: 'What characters say, and what we can work out from it.',
      blocks: [
        { h: 'Dialogue', p: '<b>Dialogue</b> is the words the characters say. It is written inside quotation marks: "Have you finished your essay?" asked Lucas.' },
        { v: pics([P('🗣️', 'Dialogue', 'the words characters say'), P('🔍', 'Text evidence', 'clues in the story'), P('💡', 'Inference', 'what you work out')]) },
        { h: 'Realistic dialogue', p: 'In "Experts, Incorporated", Rodney and his friends talk the way <b>real kids</b> talk. That makes the story feel real.' },
        { h: 'Inference', p: 'An <b>inference</b> is a decision you make using <b>text evidence</b>. The story does not say "Rodney is nervous", but he cannot think of what to write and time is running out. So we infer he feels <b>nervous and stressed</b>.' },
        { tip: 'An inference is not a wild guess. You must be able to point to the clue in the text.' }
      ],
      gen: pool([
        ['What is dialogue?', 'the words the characters say', ['the pictures on the page', 'the list of chapters', 'the end of the story'], 'Dialogue is what the characters say to each other.'],
        ['Which marks show that someone is speaking?', 'quotation marks " "', ['brackets ( )', 'a hyphen -', 'a heading'], 'Spoken words go inside quotation marks.'],
        ['What do you need to make an inference?', 'text evidence', ['a wild guess', 'the number of pages', 'the colour of the cover'], 'An inference is based on clues in the text.'],
        ['"Mia\'s hands shook as she walked onto the stage." What can you infer?', 'Mia feels nervous.', ['Mia feels sleepy.', 'Mia is hungry.', 'Mia is bored.'], 'Shaking hands are a clue that she is nervous.'],
        ['"Ali slammed the door and threw his bag down." What can you infer?', 'Ali is angry.', ['Ali is happy.', 'Ali is tired of reading.', 'Ali is cold.'], 'Slamming a door and throwing a bag are clues that he is angry.'],
        ['Why does the dialogue in "Experts, Incorporated" seem real?', 'The characters talk the way real kids talk.', ['They speak in poems.', 'They never ask questions.', 'They use only long, formal words.'], 'Natural, everyday speech makes dialogue feel real.'],
        ['What has Rodney not finished in "Experts, Incorporated"?', 'his essay', ['his lunch', 'his painting', 'his chores'], 'Lucas asks Rodney if he has finished his essay.'],
        ['Which sentence is dialogue?', '"Let\'s go," said Omar.', ['Omar went to the park.', 'The park was big.', 'It was a sunny day.'], 'Only this sentence shows the exact words a character says.']
      ])
    },
    {
      id: 'en-argue', icon: '📰', title: 'Argumentative text and text features', intro: 'How authors share an opinion and organise information.',
      blocks: [
        { h: 'Argumentative text', p: 'An <b>argumentative text</b> gives the author\'s opinion (a <b>claim</b>) and supports it with reasons and facts. "Dollars and Sense" is an argumentative text.' },
        { v: pics([P('📊', 'Bar graph', 'compares information'), P('🔖', 'Heading', 'tells what a section is about'), P('🎯', 'Central idea', 'the most important point'), P('🔁', 'Reread', 'to understand details')]) },
        { h: 'Dollars and Sense', p: 'Blake Mycoskie saw that very few children in poor villages in Argentina had <b>shoes</b>. He started a <b>one-for-one</b> program: when a pair is bought, one pair is <b>given away</b>.<br>Hard Rock Cafe raises funds for charity by selling <b>T-shirts</b>. Its motto is "<b>Love All, Serve All</b>".' },
        { h: 'Speaking Out to Stop Bullying', p: 'Police officers in Midland, Texas, tell students that bullying <b>can be a crime</b>. If you see bullying, <b>report it right away</b>. Everyone has a right to <b>feel safe and be treated with respect</b>.' },
        { tip: 'The central idea is the author\'s most important point. A small extra fact is only a detail.' }
      ],
      gen: pool([
        ['What does a bar graph help readers do?', 'compare information', ['find rhyming words', 'hear the characters', 'learn the author\'s age'], 'Bars of different heights let you compare amounts quickly.'],
        ['What does a heading tell you?', 'what a section is mostly about', ['who printed the book', 'how to say a word', 'how the story ends'], 'A heading is a title for one section.'],
        ['What is the central idea of a text?', 'the author\'s most important point', ['the longest word', 'the first picture', 'a small extra fact'], 'The central idea is the main point the author wants you to understand.'],
        ['Why should you reread part of a text?', 'to understand important facts and details', ['to finish faster', 'to count the words', 'to change the ending'], 'Reading again helps you catch details you missed.'],
        ['What does an argumentative text do?', 'gives an opinion with reasons', ['tells a made-up story', 'uses rhyme and rhythm', 'is acted on a stage'], 'It makes a claim and supports it with reasons and facts.'],
        ['In a one-for-one program, what happens when a pair of shoes is bought?', 'one pair is given away', ['one dollar is saved', 'one pair is free for the buyer', 'one T-shirt is printed'], 'One pair bought means one pair given to a child in need.'],
        ['What should you do if you see bullying?', 'Report it right away.', ['Keep it a secret.', 'Laugh with the bully.', 'Walk away and forget it.'], 'The article says to report bullying right away.'],
        ['What is a claim?', 'the author\'s opinion', ['a picture', 'a heading', 'a page number'], 'A claim is what the author believes and wants to prove.']
      ])
    },
    {
      id: 'en-vocab', icon: '📚', title: 'Vocabulary and suffixes', intro: 'New words, and word endings that change meaning.',
      blocks: [
        { h: 'Key words', p: 'Learn each word with its picture and meaning.' },
        { v: pics(VOC.slice(0, 6).map(v => P(v[2], v[0], v[1]))) },
        { h: 'Suffixes', p: 'A <b>suffix</b> is a word part added to the end of a word.<br><b>-ly</b> = done in the way of: quick → quick<b>ly</b> (in a quick way)<br><b>-ful</b> = full of: care → care<b>ful</b><br><b>-less</b> = without: care → care<b>less</b>' },
        { tip: 'To check a word, put it in the sentence. "The class held a bake sale to raise <b>funds</b>" makes sense because funds are money.' }
      ],
      gen() {
        if (R(0, 3) === 0) { const s = pick([['-ly', 'done in the way of', 'slowly'], ['-ful', 'full of', 'helpful'], ['-less', 'without', 'fearless']]); return pm(`What does the suffix <b>${s[0]}</b> mean, as in "${s[2]}"?`, s[1], ['done in the way of', 'full of', 'without', 'not or the opposite of'].filter(x => x !== s[1]), `${s[0]} means "${s[1]}", as in ${s[2]}.`); }
        const v = pick(VOC), oth = shuf(VOC.filter(x => x !== v));
        return R(0, 1) ? pm(`What does <b>${v[0]}</b> mean?`, v[1], oth.map(x => x[1]), `${v[0]} means "${v[1]}".`) : pm(`Which word means "${v[1]}"?`, v[0], oth.map(x => x[0]), `The word is ${v[0]}.`);
      }
    },
    {
      id: 'en-clauses', icon: '🧱', title: 'Clauses, conjunctions and relative words', intro: 'The building blocks of sentences.',
      blocks: [
        { h: 'Clause', p: 'A <b>clause</b> is a group of words with a <b>subject</b> and a <b>verb</b>: <u>The bell</u> <b>rang</b>.' },
        { v: pics([P('🧍', 'Independent clause', 'can stand alone'), P('🤝', 'Dependent clause', 'needs help')]) },
        { h: 'Two kinds', p: 'An <b>independent</b> (main) clause can stand alone as a sentence: <i>I felt very sleepy.</i><br>A <b>dependent</b> (subordinate) clause cannot stand alone: <i>Because she was so smart</i> … (what happened?)' },
        { h: 'Subordinating conjunctions', p: 'These words start dependent clauses: <b>because, before, after, when, if, although, while</b>.' },
        { h: 'Relative pronouns and adverbs', p: '<b>Relative pronouns:</b> who, whom, whose, which, that — <i>This is Harry, <b>whom</b> I met yesterday.</i><br><b>Relative adverbs:</b> where, when, why — <i>This is the place <b>where</b> we had lunch.</i>' },
        { tip: 'Read the clause alone. If you are left asking "…and then what?", it is dependent.' }
      ],
      gen: pool([
        ['What must every clause have?', 'a subject and a verb', ['only a noun', 'only an adjective', 'a question mark'], 'A clause always has a subject and a verb.'],
        ['Which is an independent clause?', 'The dog barked.', ['When the dog barked.', 'Because the dog barked.', 'After the dog barked.'], 'It can stand alone as a sentence.'],
        ['Which is a dependent clause?', 'After we ate lunch.', ['We ate lunch.', 'Lunch was good.', 'I like lunch.'], '"After" makes it depend on another clause.'],
        ['Which word is a subordinating conjunction?', 'because', ['table', 'happy', 'quickly'], '"Because" starts a dependent clause.'],
        ['Which word is a relative pronoun?', 'who', ['where', 'before', 'and'], 'Who, whom, whose, which and that are relative pronouns.'],
        ['Which word is a relative adverb?', 'where', ['which', 'that', 'whom'], 'Where, when and why are relative adverbs.'],
        ['Choose the right word: "The girl ___ won the prize is my sister."', 'who', ['where', 'when', 'why'], 'We use "who" for a person.'],
        ['Choose the right word: "That is the park ___ we play."', 'where', ['who', 'whom', 'which is'], 'We use "where" for a place.'],
        ['What is another name for a dependent clause?', 'a subordinate clause', ['a main clause', 'a simple clause', 'a capital clause'], 'Dependent and subordinate mean the same thing here.']
      ])
    },
    {
      id: 'en-complex', icon: '🔗', title: 'Complex sentences and commas', intro: 'Join a dependent clause to an independent clause.',
      blocks: [
        { h: 'Complex sentence', p: 'A <b>complex sentence</b> has one independent clause and one or more dependent clauses.<br><i>Because she was so smart, she got a perfect score.</i>' },
        { v: pics([P('1️⃣', 'Dependent first', 'use a comma'), P('2️⃣', 'Dependent last', 'no comma')]) },
        { h: 'The comma rule', p: 'Dependent clause <b>first</b> → put a comma after it: <i><b>When you arrive,</b> call me.</i><br>Dependent clause <b>last</b> → usually no comma: <i>Call me <b>when you arrive</b>.</i>' },
        { h: 'End marks', p: 'A statement ends with a period. Only a question ends with a question mark: <i>She welcomed the people who just moved in<b>.</b></i>' },
        { tip: 'Does the sentence START with because, when, before, after or if? Then look for the comma after the first clause.' }
      ],
      gen: pool([
        ['Where does the comma go? Choose the correct sentence.', 'After we ate, we washed the dishes.', ['After we ate we washed the dishes.', 'After, we ate we washed the dishes.', 'After we ate we, washed the dishes.'], 'The dependent clause comes first, so a comma follows it.'],
        ['The dependent clause comes last. Choose the correct sentence.', 'We washed the dishes after we ate.', ['We washed the dishes, after we ate.', 'We washed, the dishes after we ate.', 'We washed the dishes after, we ate.'], 'The dependent clause comes last, so no comma is needed.'],
        ['The sentence starts with “If”. Choose the correct sentence.', 'If it rains, we will stay inside.', ['If it rains we will stay inside.', 'If, it rains we will stay inside.', 'If it rains we, will stay inside.'], 'The dependent clause comes first, so a comma follows it.'],
        ['What does a complex sentence have?', 'one independent clause and at least one dependent clause', ['only one word', 'only a dependent clause', 'two sentences with no verbs'], 'It joins a main clause with a dependent clause.'],
        ['Begin with "When": "I smiled when I saw the cake."', 'When I saw the cake, I smiled.', ['When I saw the cake I smiled.', 'When I smiled, I saw the cake.', 'I smiled, when I saw the cake.'], 'Move the "when" clause to the front and add a comma after it.'],
        ['Which end mark does a statement need?', 'a period (.)', ['a question mark (?)', 'a comma (,)', 'no mark'], 'A statement tells something, so it ends with a period.'],
        ['The sentence starts with “Because”. Choose the correct sentence.', 'Because it was cold, I wore a coat.', ['Because it was cold I wore a coat.', 'Because, it was cold I wore a coat.', 'Because it was, cold I wore a coat.'], 'The "because" clause comes first, so a comma follows it.'],
        ['The “because” clause comes last. Choose the correct sentence.', 'I wore a coat because it was cold.', ['I wore a coat, because it was cold.', 'I wore, a coat because it was cold.', 'I wore a coat because, it was cold.'], 'The "because" clause comes last, so no comma is needed.']
      ])
    },
    {
      id: 'en-sentences', icon: '🛠️', title: 'Fixing and rewriting sentences', intro: 'Join sentences, change them, and fix common mistakes.',
      blocks: [
        { h: 'Joining with "but"', p: 'Use a comma + <b>but</b> to join two opposite ideas: <i>Maura was worried<b>, but</b> she called Tina anyway.</i>' },
        { v: pics([P('🏃', 'Run-on', 'two sentences stuck together'), P('✂️', 'Comma splice', 'joined with only a comma'), P('🧩', 'Fragment', 'a piece is missing')]) },
        { h: 'Three mistakes', p: '<b>Run-on:</b> <i>We have a new car it is bright red.</i> → <i>We have a new car<b>.</b> It is bright red.</i><br><b>Comma splice:</b> <i>We tried to catch the mouse, it got away.</i> → add <b>but</b> after the comma.<br><b>Fragment:</b> <i>Waited for you a long time.</i> → add a subject: <i><b>I</b> waited for you a long time.</i>' },
        { h: 'Questions and past tense', p: 'Yes/no question with a past verb: use <b>Did</b> + the base verb. <i>Rodney finished</i> → <i><b>Did</b> Rodney <b>finish</b>…?</i><br>Past tense: add <b>-ed</b>. <i>visit</i> → <i>visit<b>ed</b></i>' },
        { h: 'Words that sound the same', p: '<b>their</b> = belonging to them · <b>there</b> = in that place · <b>piece</b> = a part · <b>peace</b> = calm' },
        { tip: 'Read the sentence aloud. If you stop twice to take a breath, it may be two sentences.' }
      ],
      gen: pool([
        ['Which is a fragment?', 'Ran to the shop.', ['He ran to the shop.', 'She is tall.', 'We like milk.'], 'It has no subject. Who ran?'],
        ['Which is a run-on sentence?', 'I like cats they are soft.', ['I like cats. They are soft.', 'I like cats because they are soft.', 'I like soft cats.'], 'Two sentences are stuck together with no punctuation or joining word.'],
        ['Fix the comma splice: "It was late, we went home."', 'It was late, so we went home.', ['It was late we went home.', 'It was, late we went home.', 'It was late, we, went home.'], 'Add a joining word after the comma.'],
        ['Join using "but": "I was tired. I finished my homework."', 'I was tired, but I finished my homework.', ['I was tired but, I finished my homework.', 'I was tired, I finished my homework.', 'But I was tired I finished my homework.'], 'Use a comma and "but" between the two ideas.'],
        ['Change into a yes/no question: "Sara painted a picture."', 'Did Sara paint a picture?', ['Did Sara painted a picture?', 'Sara did paint a picture.', 'Does Sara painted a picture?'], 'Use "Did" and the base verb "paint".'],
        ['Rewrite in the past tense: "They walk to school."', 'They walked to school.', ['They walks to school.', 'They walking to school.', 'They will walk to school.'], 'Add -ed to make the past tense.'],
        ['Choose the right word: "The children lost ___ ball."', 'their', ['there', 'they\'re', 'thier'], '"Their" shows the ball belongs to them.'],
        ['Choose the right word: "I ate a ___ of cake."', 'piece', ['peace', 'peice', 'pease'], 'A piece is a part of something.']
      ])
    },
    {
      id: 'en-longi', icon: '🔤', title: 'Long i spelling', intro: 'Five ways to spell the long i sound.',
      blocks: [
        { h: 'The long i sound', p: 'Long i says its own name, like in <b>time</b>. It can be spelled five ways.' },
        { v: pics([P('🌙', 'igh', 'slight, sigh, night'), P('🕵️', 'y', 'sly, pry, spy, shy'), P('🥧', 'ie', 'die, pies, tie'), P('🚗', 'i_e', 'prime, drive, wipe'), P('🧠', 'i', 'minding, kind')]) },
        { h: 'Meanings', p: '<b>spy</b> = to watch secretly · <b>pry</b> = to be nosy · <b>sly</b> = clever in a tricky way · <b>shy</b> = not bold · <b>sigh</b> = to breathe out sadly' },
        { h: 'Rhymes and ABC order', p: '<b>prime</b> rhymes with <b>time</b>.<br>For ABC order, look at the first letter. If it is the same, look at the next letters: pr<b>i</b>de comes before pr<b>y</b>.' },
        { tip: 'i_e means there is a letter between i and the silent e: dr-i-v-e.' }
      ],
      gen() {
        const keys = Object.keys(LONGI), k = pick(keys), w = pick(LONGI[k]);
        const wrong = shuf(keys.filter(x => x !== k).map(x => pick(LONGI[x])));
        if (R(0, 1)) return pm(`Which word has the long i sound spelled <b>${k}</b>?`, w, wrong, `${w} spells long i with ${k}.`);
        return pm(`How is the long i sound spelled in <b>${w}</b>?`, k, keys.filter(x => x !== k), `${w} spells long i with ${k}.`);
      }
    },
    {
      id: 'en-idioms', icon: '🦋', title: 'Idioms', intro: 'Phrases that mean something different from their words.',
      blocks: [
        { h: 'What is an idiom?', p: 'An <b>idiom</b> is a phrase whose meaning is different from the meaning of its words.' },
        { v: pics([P('🦋', 'butterflies in my stomach', 'feeling nervous'), P('⚾', 'right off the bat', 'immediately'), P('🪨', 'between a rock and a hard place', 'a difficult situation with no good choices'), P('🦶', 'get off on the wrong foot', 'make a bad start'), P('🍰', 'a piece of cake', 'very easy')]) },
        { h: 'Without the idiom', p: '<i>The test was a piece of cake.</i> → <i>The test was <b>very easy</b>.</i>' },
        { tip: 'Do not read an idiom word by word. Ask: "What is the speaker really saying?"' }
      ],
      gen: pool([
        ['"I had butterflies in my stomach before the race." How did the speaker feel?', 'nervous', ['hungry', 'sleepy', 'angry'], 'Butterflies in your stomach means feeling nervous.'],
        ['"She answered right off the bat." When did she answer?', 'immediately', ['very slowly', 'never', 'after a long time'], 'Right off the bat means immediately.'],
        ['"The homework was a piece of cake." What does it mean?', 'It was very easy.', ['It was delicious.', 'It was very hard.', 'It was about baking.'], 'A piece of cake means very easy.'],
        ['"We got off on the wrong foot." What does it mean?', 'We made a bad start.', ['We hurt our feet.', 'We ran very fast.', 'We arrived early.'], 'To get off on the wrong foot is to make a bad start.'],
        ['"I am between a rock and a hard place." What does it mean?', 'I am in a difficult situation.', ['I am building a wall.', 'I am playing outside.', 'I am very happy.'], 'It means you have no good choices.'],
        ['What is an idiom?', 'a phrase with a special meaning', ['a kind of noun', 'a long sentence', 'a spelling rule'], 'An idiom does not mean exactly what its words say.'],
        ['Which sentence uses an idiom?', 'It is raining cats and dogs.', ['It is raining heavily.', 'The cats are wet.', 'The dogs are outside.'], 'Cats and dogs are not really falling. It means it is raining very hard.'],
        ['Rewrite without the idiom: "Hold your horses!"', 'Wait a moment!', ['Hold the animals!', 'Ride quickly!', 'Feed the horses!'], 'Hold your horses means wait.']
      ])
    },
    {
      id: 'en-writing', icon: '✍️', title: 'Writing a paragraph', intro: 'Write about your favourite hobby.',
      blocks: [
        { h: 'Three parts', p: 'A good paragraph has a <b>topic sentence</b>, <b>details</b>, and a <b>closing sentence</b>.' },
        { v: pics([P('🎯', 'Topic sentence', 'says what it is about'), P('🧩', 'Details', '3 or 4 sentences that tell more'), P('🏁', 'Closing', 'ends the paragraph')]) },
        { h: 'Model paragraph', p: '<b>My favorite hobby is drawing.</b> I like to draw animals and cartoon characters in my free time. I use colored pencils and a big notebook. Drawing makes me feel calm and happy. I also show my pictures to my family and friends. <b>I want to be a great artist one day.</b>' },
        { h: 'Checklist', p: '✅ Capital letter at the start of every sentence<br>✅ A period at the end<br>✅ What? When? With what? How does it make me feel?' },
        { tip: 'Start with "My favorite hobby is …" and end with a wish or a feeling.' }
      ],
      gen: pool([
        ['What does a topic sentence do?', 'It says what the paragraph is about.', ['It ends the paragraph.', 'It lists page numbers.', 'It asks the reader to leave.'], 'The topic sentence introduces the main idea.'],
        ['Which is a good topic sentence for a paragraph about a hobby?', 'My favorite hobby is swimming.', ['I use goggles.', 'The end.', 'It is fun also.'], 'It names the hobby the paragraph will describe.'],
        ['Which is a detail sentence?', 'I swim at the pool every Saturday.', ['My favorite hobby is swimming.', 'Hobbies.', 'Swimming swimming.'], 'It gives more information about the hobby.'],
        ['Which is a good closing sentence?', 'I hope to become a great swimmer one day.', ['I have goggles.', 'The water.', 'First, I get my bag.'], 'It ends the paragraph with a wish.'],
        ['How must every sentence begin?', 'with a capital letter', ['with a comma', 'with a number', 'with a small letter'], 'Every sentence starts with a capital letter.'],
        ['Which sentence is written correctly?', 'Drawing makes me feel calm.', ['drawing makes me feel calm.', 'Drawing makes me feel calm', 'drawing makes me feel calm'], 'It starts with a capital letter and ends with a period.']
      ])
    }
  ];

  /* ───────── exam: Part 1 ───────── */
  section('Part 1 · Reading and vocabulary', '📖');
  let q = S('en-plot', 'The question is about the plot of a story: the problem and how it is solved.', 'Remember: the <b>conflict</b> is the problem, and the <b>resolution</b> is how the problem is solved.');
  q('In a story, a conflict is ______.', ['the title of the story', 'a problem that needs to be solved', 'the place where it happens', 'a picture in the text'], 1, 'A conflict is the problem the character has to solve. The place where it happens is the setting.');
  q('The way a conflict is solved is called the ______.', ['resolution', 'character', 'setting', 'heading'], 0, 'The resolution is the part of the story where the problem is solved.');
  q('In “The Talent Show,” what is Maura’s problem?', ['She cannot find the talent show.', 'She forgot how to juggle.', 'Tina does not want to be in the show.', 'She does not want to do an act with Tina but is afraid to tell her.'], 3, 'Maura wants to perform alone, but she is afraid of hurting Tina’s feelings. That worry is the conflict.');
  q('Who advises Maura to tell Tina the truth about how she feels?', ['her teacher', 'her grandmother', 'her brother', 'her coach'], 1, 'Maura talks to her grandmother, who tells her to be honest with Tina.');
  q('How is the conflict in “The Talent Show” resolved?', ['Maura stays home from the show.', 'Tina and Maura stop being friends.', 'Maura calls Tina and says she wants to do her act alone.', 'The talent show is cancelled.'], 2, 'Maura follows her grandmother’s advice and tells Tina the truth on the phone. That solves the problem.');
  q = S('en-dialogue', 'The question is about dialogue and making inferences in “Experts, Incorporated”.', 'Remember: <b>dialogue</b> is what characters say, and an <b>inference</b> uses clues from the text.');
  q('Dialogue in a story is ______.', ['the list of chapters', 'the pictures on the page', 'the words the characters say', 'the end of the story'], 2, 'Dialogue is the conversation between characters. It is written inside quotation marks.');
  q('Why does the dialogue between Rodney and his friends seem real?', ['They use only long, formal words.', 'They talk the way real kids talk.', 'They never ask questions.', 'They speak in poems.'], 1, 'The friends use everyday words and short sentences, just like real children.');
  q('How does Rodney feel as he tries to think of what to write about?', ['calm and relaxed', 'proud and cheerful', 'nervous and stressed', 'sleepy and bored'], 2, 'He cannot think of a topic and he is running out of time. These clues show he is nervous and stressed.');
  q('Lucas asks Rodney if he has finished his ______.', ['lunch', 'painting', 'essay', 'chores'], 2, 'Rodney has to write an essay for school, and Lucas asks him about it.');
  q('An inference is a decision you make based on ______.', ['a wild guess', 'the number of pages', 'the color of the cover', 'text evidence'], 3, 'An inference is not a guess. It is based on evidence (clues) in the text.');
  q = S('en-argue', 'The question is about the article “Speaking Out to Stop Bullying”.', 'Think about what the article tells students to do about bullying.');
  q('What do police officers in Midland, Texas, tell students?', ['Bullying can be a crime.', 'Bullying is part of growing up.', 'Only adults can report bullying.', 'Bullies are never punished.'], 0, 'The officers explain that bullying is serious and can even be a crime.');
  q('What should you do if you see bullying?', ['Laugh with the bully.', 'Report it right away.', 'Keep it a secret.', 'Walk away and forget it.'], 1, 'The article says to speak out: tell an adult right away.');
  q('According to the article, everyone has a right to ______.', ['feel safe and be treated with respect', 'choose who may attend school', 'tease classmates', 'break school rules'], 0, 'The article’s main message is that every student should feel safe and respected.');
  q = S('en-argue', 'The question is about the article “Dollars and Sense”.', 'Remember: this article gives an opinion about businesses that help people, with facts to support it.');
  q('“Dollars and Sense” is an example of ______ text.', ['poetry', 'argumentative', 'fantasy', 'drama'], 1, 'The author makes a claim and supports it with reasons, so it is an argumentative text.');
  q('What did Mycoskie notice in poor villages in Argentina?', ['The children had no books.', 'There were no schools.', 'Very few children had shoes.', 'The shops sold too many shoes.'], 2, 'He saw that most of the children had no shoes, so he wanted to help.');
  q('In the one-for-one program, when a pair of shoes is bought, ______.', ['one pair is free for the buyer', 'one dollar is saved', 'one T-shirt is printed', 'one pair is given away'], 3, '“One for one” means: one pair bought, one pair given to a child who needs shoes.');
  q('One way Hard Rock Cafe raises funds for charity is by selling ______.', ['shoes', 'wheelchairs', 'T-shirts', 'cookies'], 2, 'The company sells special T-shirts and gives money from them to charity.');
  q('What is Hard Rock Cafe’s motto?', ['Dollars and Sense', 'Love All, Serve All', 'Shoes for Tomorrow', 'Speak Up Now'], 1, 'A motto is a short saying a group lives by. Theirs is “Love All, Serve All”.');
  q = S('en-vocab', 'The question asks for the meaning of a vocabulary word or a suffix.', 'Try each choice in the sentence and see which one makes sense.');
  q('A compassionate person is ______.', ['kind and caring', 'rude and selfish', 'fast and strong', 'quiet and shy'], 0, 'Compassionate means you care about other people’s feelings and want to help.');
  q('The class held a bake sale to raise ______ for the library.', ['routine', 'process', 'dialogue', 'funds'], 3, 'Funds are money collected for a purpose. A bake sale raises money.');
  q('Something innovative is ______.', ['old and broken', 'small and cheap', 'slow and boring', 'new and creative'], 3, 'Innovative describes a new idea or a new way of doing something.');
  q('Things you do in the same order every day are your ______.', ['enterprise', 'routine', 'evidence', 'claim'], 1, 'A routine is a regular set of actions, like a morning routine.');
  q('The suffix -ly means ______.', ['related or belonging to', 'state or quality of', 'not or the opposite of', 'done in the way of'], 3, '-ly tells how something is done: quickly means “in a quick way”.');
  q = S('en-argue', 'The question is about reading skills: rereading, text features and the central idea.', 'Think about why each text feature is on the page and what job it does.');
  q('Why should you reread part of a text?', ['to understand important facts and details', 'to finish the book faster', 'to count the words', 'to change the ending'], 0, 'Reading a part again helps you notice and understand details you missed the first time.');
  q('A bar graph helps readers ______.', ['hear the characters', 'find rhyming words', 'compare information', 'learn the author’s age'], 2, 'The bars show amounts side by side, so you can compare them quickly.');
  q('Headings tell you ______.', ['who printed the book', 'what a section is mostly about', 'how much money was raised', 'how to say a word'], 1, 'A heading is like a title for one section of the text.');
  q('The central idea of a text is ______.', ['the longest word', 'the first picture', 'the author’s most important point', 'a small extra fact'], 2, 'The central idea is the main thing the author wants you to understand. Small facts are only details.');

  /* ───────── Part 2 ───────── */
  section('Part 2 · Rewrite the sentences', '✏️');
  q = S('en-sentences', 'We must rewrite the sentence in the way the instruction says.', 'Read the instruction in brackets carefully. Change only what it asks for.');
  q('Join the sentences using “but”: <b>Maura was worried. She called Tina anyway.</b>', ['Maura was worried, but she called Tina anyway.', 'Maura was worried but, she called Tina anyway.', 'But Maura was worried she called Tina anyway.', 'Maura was worried, she called Tina anyway.'], 0, 'Put a comma after the first idea, then “but”, then the second idea with a small letter.');
  q('Change into a yes/no question: <b>Rodney finished his essay.</b>', ['Did Rodney finished his essay?', 'Rodney did finish his essay.', 'Did Rodney finish his essay?', 'Does Rodney finished his essay?'], 2, '“Finished” is past tense, so the question starts with “Did”. After “Did”, the verb goes back to its base form: finish.');
  q('Rewrite in the past tense: <b>The police officers visit the schools.</b>', ['The police officers visits the schools.', 'The police officers visited the schools.', 'The police officers are visiting the schools.', 'The police officers will visit the schools.'], 1, 'To make the past tense of “visit”, add -ed: visited.');

  /* ───────── Part 3 ───────── */
  section('Part 3 · Grammar, spelling and idioms', '🧱');
  q = S('en-clauses', 'The question is about clauses and the words that join them.', 'Remember: a clause has a subject and a verb. An <b>independent</b> clause can stand alone; a <b>dependent</b> clause cannot.');
  q('A clause is a group of words that has ______.', ['only a noun', 'only an adjective', 'a capital letter and a period', 'a subject and a verb'], 3, 'Every clause needs a subject (who or what) and a verb (what they do).');
  q('An independent (main) clause ______.', ['cannot stand alone', 'always begins with “because”', 'can stand alone as a sentence', 'has no verb'], 2, 'Independent means it does not need help. It is a complete sentence by itself.');
  q('Which group of words is a dependent clause?', ['She got a perfect score.', 'The school bell rang.', 'Because she was so smart.', 'The doctor helped.'], 2, '“Because she was so smart” leaves you waiting for more. The word “because” makes it dependent.');
  q('Which group of words is an independent clause?', ['When it was time to go.', 'I felt very sleepy.', 'Before I could ask.', 'Because it was hot.'], 1, '“I felt very sleepy” is a complete thought. The others start with when, before and because, so they cannot stand alone.');
  q('Another name for a dependent clause is a ______ clause.', ['main', 'subordinate', 'simple', 'capital'], 1, 'A dependent clause is also called a subordinate clause. A main clause is the independent one.');
  q('Which word is a subordinating conjunction?', ['before', 'doctor', 'bell', 'sleepy'], 0, '“Before” can start a dependent clause: before I could ask. The others are nouns or an adjective.');
  q('In “I fixed the lock, which wasn’t easy!” the word <b>which</b> is a ______.', ['relative adverb', 'noun', 'relative pronoun', 'verb'], 2, 'Who, whom, whose, which and that are relative pronouns.');
  q('In “This is the place where we had lunch,” the word <b>where</b> is a ______.', ['relative pronoun', 'noun', 'adjective', 'relative adverb'], 3, 'Where, when and why are relative adverbs. “Where” tells about a place.');
  q('Which group lists only relative pronouns?', ['where, when, why', 'before, because, after', 'who, whom, which, that', 'and, but, or'], 2, 'Who, whom, which and that are relative pronouns. Where, when, why are relative adverbs.');
  q('Which group lists only relative adverbs?', ['who, whom, which', 'that, whose, who', 'if, so, and', 'where, when, why'], 3, 'Where (place), when (time) and why (reason) are the relative adverbs.');
  q = S('en-complex', 'The question is about complex sentences and where the comma goes.', 'Remember: dependent clause <b>first</b> → comma after it. Dependent clause <b>last</b> → no comma.');
  q('A complex sentence has ______.', ['two simple sentences with no verbs', 'only a dependent clause', 'only one word', 'one independent clause and one or more dependent clauses'], 3, 'A complex sentence joins a main (independent) clause with at least one dependent clause.');
  q('When a dependent clause begins a complex sentence, it usually ______.', ['is not followed by a comma', 'is followed by a comma', 'is followed by a period', 'has no verb'], 1, 'When the dependent clause comes first, put a comma after it.');
  q('Which sentence is punctuated correctly?', ['Before I got my shoes, I put on my socks.', 'Before I got my shoes I put on my socks.', 'Before, I got my shoes I put on my socks.', 'Before I got my shoes I, put on my socks.'], 0, '“Before I got my shoes” is the dependent clause and it comes first, so the comma goes right after “shoes”.');
  q('Which sentence is punctuated correctly?', ['I was four years old, when my brother was born.', 'I was four, years old when my brother was born.', 'I was four years old when my brother was born.', 'I was four years old when, my brother was born.'], 2, 'The dependent clause “when my brother was born” comes last, so no comma is needed.');
  q = S('en-longi', 'The question is about words with the long i sound.', 'Long i can be spelled <b>igh</b>, <b>y</b>, <b>ie</b>, <b>i_e</b> or <b>i</b>. Look closely at the letters in each word.');
  q('Which word has the long i sound spelled <b>igh</b>?', ['prime', 'slight', 'sly', 'pies'], 1, 'sl-<b>igh</b>-t has the letters igh.');
  q('Which word has the long i sound spelled <b>y</b>?', ['slice', 'pies', 'sigh', 'sly'], 3, 'sl<b>y</b> ends in y, and the y says long i.');
  q('Which word has the long i sound spelled <b>ie</b>?', ['file', 'die', 'sly', 'height'], 1, 'd<b>ie</b> has i and e together. In “file” there is a letter between them, so that is i_e.');
  q('Which word has the long i sound spelled <b>i_e</b>?', ['sly', 'prime', 'sigh', 'die'], 1, 'pr<b>i</b>m<b>e</b> has i, then one letter, then a silent e.');
  q('Which word has the long i sound spelled <b>i</b>?', ['drive', 'pies', 'slight', 'minding'], 3, 'In m<b>i</b>nding, the letter i alone says long i. There is no silent e, gh or y.');
  q('Which word rhymes with <b>time</b>?', ['prime', 'thin', 'came', 'split'], 0, 'Rhyming words end with the same sound: t-<b>ime</b>, pr-<b>ime</b>.');
  q('Which list is in correct alphabetical order?', ['drive, minding, pry, pride, wipe', 'minding, drive, pride, pry, wipe', 'drive, minding, pride, pry, wipe', 'drive, pride, minding, pry, wipe'], 2, 'First letters: d, m, p, p, w. For the two p-words, compare the third letter: pr<b>i</b>de comes before pr<b>y</b> because i comes before y.');
  q('Which spelling word means “to watch secretly”?', ['pry', 'spy', 'sigh', 'wipe'], 1, 'To spy is to watch someone secretly. To pry is to be nosy and ask too many questions.');
  q('Which spelling word is the antonym of <b>bold</b>?', ['sly', 'drive', 'shy', 'wipe'], 2, 'An antonym is an opposite. A bold person is brave; a shy person is timid.');
  q = S('en-idioms', 'The question asks what an idiom really means.', 'Do not read the idiom word by word. Think about the feeling or situation it describes.');
  q('The idiom “butterflies in my stomach” means ______.', ['feeling nervous', 'feeling hungry', 'eating too fast', 'seeing insects'], 0, 'When you are nervous, your stomach feels fluttery, like butterflies moving inside.');
  q('The idiom “right off the bat” means ______.', ['very slowly', 'after a long time', 'immediately', 'never'], 2, 'It means at once, with no waiting — like a ball flying off the bat the moment it is hit.');
  q('If you are “between a rock and a hard place,” you are ______.', ['playing outside', 'building a wall', 'very happy', 'in a difficult situation with no good choices'], 3, 'Both choices are hard, like being stuck between two hard things.');
  q('To “get off on the wrong foot” is to ______.', ['hurt your foot', 'run very fast', 'make a bad start', 'arrive early'], 2, 'It means something started badly, for example when you first meet someone.');

  /* ───────── Part 4 ───────── */
  section('Part 4 · Correct the mistake', '🔧');
  q = S('en-complex', 'The sentence has one mistake in punctuation. We must choose the corrected sentence.', 'Find the dependent clause. If it comes first, it needs a comma after it. If it comes last, it does not.');
  q('Correct the mistake: <b>She welcomed the people who just moved in?</b>', ['She welcomed the people, who just moved in?', 'She welcomed the people who just moved in.', 'She welcomed the people who just moved in!?', 'she welcomed the people who just moved in?'], 1, 'This sentence tells something; it does not ask. A statement ends with a period, not a question mark.');
  q('Correct the mistake: <b>Because she was so smart she got a perfect score.</b>', ['Because she was so smart, she got a perfect score.', 'Because, she was so smart she got a perfect score.', 'Because she was so smart she got, a perfect score.', 'Because she was, so smart she got a perfect score.'], 0, 'The dependent clause “Because she was so smart” comes first, so it needs a comma after “smart”.');
  q('Correct the mistake: <b>I was four years old, when my brother was born.</b>', ['I was four, years old when my brother was born.', 'I was four years old when, my brother was born.', 'I was four years old when my brother was born.', 'I, was four years old when my brother was born.'], 2, 'The dependent clause “when my brother was born” comes last, so the comma must be removed.');
  q = S('en-clauses', 'The sentence has one mistake. We must choose the corrected sentence.', 'Look at the relative pronoun and the clause it starts.');
  q('Correct the mistake: <b>Turn off the timer, that is buzzing in the kitchen.</b>', ['Turn off, the timer that is buzzing in the kitchen.', 'Turn off the timer that is buzzing in the kitchen.', 'Turn off the timer that, is buzzing in the kitchen.', 'Turn off the timer that is buzzing, in the kitchen.'], 1, 'A clause that begins with “that” tells us which timer. It is needed in the sentence, so we do not put a comma before “that”.');
  q = S('en-complex', 'The sentence has one mistake in punctuation. We must choose the corrected sentence.', 'Find the dependent clause. If it comes first, it needs a comma after it.');
  q('Correct the mistake: <b>When a year has passed Earth has revolved once around the sun.</b>', ['When a year has passed Earth, has revolved once around the sun.', 'When, a year has passed Earth has revolved once around the sun.', 'When a year has passed, Earth has revolved once around the sun.', 'When a year, has passed Earth has revolved once around the sun.'], 2, 'The dependent clause “When a year has passed” comes first, so it needs a comma after “passed”.');
  q = S('en-sentences', 'The sentence has one mistake. We must choose the corrected sentence.', 'Check: is it two sentences stuck together? Is a word spelled the wrong way?');
  q('Correct the mistake: <b>We have a new car it is bright red.</b>', ['We have a new car, it is bright red.', 'We have a new car. It is bright red.', 'We have a new car it, is bright red.', 'We have, a new car it is bright red.'], 1, 'This is a run-on: two complete sentences with nothing between them. Put a period after “car” and start “It” with a capital letter.');
  q('Correct the mistake: <b>I must hurry up, the store will close shortly.</b>', ['I must hurry up the store will close shortly.', 'I must, hurry up the store will close shortly.', 'I must hurry up because the store will close shortly.', 'I must hurry up, the store, will close shortly.'], 2, 'A comma alone cannot join two sentences (a comma splice). The second part gives the reason, so we join them with “because”.');
  q = S('en-idioms', 'The sentence has one spelling mistake in an idiom. We must choose the corrected sentence.', 'Think about words that sound the same but are spelled differently.');
  q('Correct the mistake: <b>The test was a peace of cake.</b>', ['The test was a piece of cake.', 'The test was a peece of cake.', 'The test was a peace of cack.', 'The test was a pease of cake.'], 0, '“Peace” means calm. “Piece” means a part of something. The idiom is “a piece of cake”.');
  q = S('en-sentences', 'The sentence has one mistake. We must choose the corrected sentence.', 'Think about words that sound the same but are spelled differently.');
  q('Correct the mistake: <b>The firefighters lose there hoses.</b>', ['The firefighters lose they’re hoses.', 'The firefighters lose their hoses.', 'The firefighters lose thier hoses.', 'The firefighters lose there’s hoses.'], 1, '“There” means a place. “Their” shows that something belongs to them. The hoses belong to the firefighters.');

  /* ───────── Part 5 ───────── */
  section('Part 5 · Rewrite the sentences', '🔁');
  q = S('en-clauses', 'We must join two sentences into one, using the word in the instruction.', 'Put the joining word between the two ideas so that the meaning stays the same.');
  q('Join the sentences using “because”: <b>She got a perfect score. She was so smart.</b>', ['She got a perfect score because she was so smart.', 'She was so smart because she got a perfect score.', 'Because she got a perfect score she was so smart.', 'She got a perfect score, she was so smart because.'], 0, 'Being smart is the reason, so “because” goes in front of “she was so smart”. No comma is needed because the dependent clause comes last.');
  q = S('en-complex', 'We must rewrite the sentence so that it begins with “When”.', 'Move the “when” clause to the front. A dependent clause that comes first needs a comma.');
  q('Begin the sentence with “When”: <b>Call me when you arrive.</b>', ['When you arrive call me.', 'When you arrive, call me.', 'When call me, you arrive.', 'When, you arrive call me.'], 1, 'Move “when you arrive” to the front and put a comma after it: When you arrive, call me.');
  q = S('en-clauses', 'We must join two sentences into one, using the word in the instruction.', 'Use the relative pronoun in place of the repeated person.');
  q('Join the sentences using “whom”: <b>This is Harry. I met him yesterday.</b>', ['This is Harry whom, I met him yesterday.', 'This is Harry, I met whom yesterday.', 'This is Harry, whom I met yesterday.', 'Whom this is Harry I met yesterday.'], 2, '“Whom” takes the place of “him”. Put a comma after Harry, then “whom I met yesterday”. Do not keep “him”.');
  q = S('en-sentences', 'The sentence is written the wrong way. We must fix it as the instruction says.', 'Run-on: nothing joins the two sentences. Comma splice: only a comma. Fragment: a part is missing.');
  q('Fix the run-on sentence: <b>The dog ran to meet its owner it was happy to see him.</b>', ['The dog ran to meet its owner, it was happy to see him.', 'The dog ran to meet its owner because it was happy to see him.', 'The dog ran to meet, its owner it was happy to see him.', 'The dog ran to meet its owner it, was happy to see him.'], 1, 'Two sentences are stuck together. The second one gives the reason, so we join them with “because”.');
  q('Fix the comma splice: <b>We tried to catch the mouse, it got away.</b>', ['We tried to catch the mouse it got away.', 'We tried to catch, the mouse it got away.', 'We tried to catch the mouse, but it got away.', 'We tried, to catch the mouse, it got away.'], 2, 'A comma alone cannot join two sentences. The ideas are opposite, so add “but” after the comma.');
  q('Fix the fragment by adding a subject: <b>Waited for you a long time.</b>', ['Waited for you a very long time.', 'Waited a long time for you.', 'For you waited a long time.', 'I waited for you a long time.'], 3, 'The sentence does not say <i>who</i> waited. Add a subject at the start: I.');
  q = S('en-idioms', 'We must rewrite the sentence with plain words instead of the idiom.', 'Ask: what does the idiom really mean?');
  q('Rewrite without using the idiom: <b>The test was a piece of cake.</b>', ['The test was very easy.', 'The test was about cake.', 'The test was delicious.', 'The test was very long.'], 0, '“A piece of cake” means very easy. So the plain sentence is: The test was very easy.');

  D[4].subjects.english = { id: 'english', title: 'English', icon: '📘', examTitle: 'First Semester Revision Sheets', lessons, exam, sections };
})();
