/* Asir Peaks Academy — Science, Grade 4 and Grade 6 (First Semester Revision). */
(function () {
  const D = window.APA_DATA; if (!D) return;
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[R(0, a.length - 1)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i);[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const P = (p, w, en) => ({ p, w, en });
  const pics = items => ({ kind: 'pics', items });
  const pm = (q, correct, wrongs, ex) => { const opts = shuf([correct, ...wrongs.slice(0, 3)]); return { t: 'mcq', q, opts, a: opts.indexOf(correct), ex }; };
  const pool = list => function () { const x = pick(list); return pm(x[0], x[1], shuf(x[2]), x[3]); };
  const TF = ['True', 'False'];
  // one exam builder per grade
  const maker = () => {
    const exam = [], sections = [];
    const section = (title, icon) => sections.push({ title, icon, from: exam.length, to: exam.length });
    const add = (k, q, opts, a, why, ask, tip, v) => { exam.push({ k, t: 'mcq', q, opts, a, ex: why, v, sol: { ask, steps: [tip, why, `So the answer is: <b>${opts[a]}</b>`] } }); sections[sections.length - 1].to = exam.length; };
    return { exam, sections, section, add };
  };

  /* ═════════════════════════ GRADE 4 ═════════════════════════ */
  (function () {
    const { exam, sections, section, add } = maker();
    const lessons = [
      {
        id: 'sc-skeleton', icon: '🦴', title: 'Body systems, bones and muscles', intro: 'How your body is organised, what holds it up and what makes it move.',
        blocks: [
          { h: 'Organ systems', p: 'An <b>organ</b> is a body part with a job, like the heart or the stomach. Organs that work together to do a particular job form an <b>organ system</b>.' },
          { v: pics([P('🦴', 'Skeleton', '206 bones'), P('💪', 'Muscles', 'about 650 muscles'), P('🧠', 'Skull', 'protects the brain')]) },
          { h: 'The skeleton', p: 'The human skeleton has <b>206 bones</b>. Bones hold the body up and protect soft organs. The <b>skull</b> protects the <b>brain</b>. The <b>rib cage</b> protects the heart and lungs.' },
          { h: 'Joints', p: 'A <b>joint</b> is where two bones meet. Joints like the <b>shoulder</b> and the <b>hip</b> let bones move in <b>all directions</b>.' },
          { h: 'Muscles', p: '<b>Voluntary</b> muscles are muscles we can control, like arm and leg muscles. <b>Involuntary</b> muscles work by themselves. We cannot control them.' },
          { h: 'Three kinds of muscle', p: '<b>Skeletal</b> muscles move the bones. <b>Smooth</b> muscles are in organs like the <b>stomach</b>. <b>Cardiac</b> muscle is found only in the heart.' },
          { tip: 'Do not mix the two numbers: 206 is bones, about 650 is muscles.' }
        ],
        gen: pool([
          ['Organs that work together to do one job form an…', 'organ system', ['organ only', 'joint', 'skeleton'], 'Several organs working together make an organ system.'],
          ['How many bones does the human skeleton have?', '206', ['650', '106', '26'], 'The human skeleton has 206 bones.'],
          ['What does the skull protect?', 'the brain', ['the heart', 'the lungs', 'the stomach'], 'The skull is a hard case around the brain.'],
          ['Muscles we cannot control are called…', 'involuntary muscles', ['voluntary muscles', 'skeletal muscles', 'arm muscles'], 'Involuntary muscles work by themselves.'],
          ['Muscles we can control are called…', 'voluntary muscles', ['involuntary muscles', 'smooth muscles', 'cardiac muscles'], 'We decide when voluntary muscles move.'],
          ['The stomach is made of which kind of muscle?', 'smooth muscle', ['cardiac muscle', 'skeletal muscle', 'voluntary muscle'], 'Organs like the stomach have smooth muscle.'],
          ['Which kind of muscle is found only in the heart?', 'cardiac muscle', ['smooth muscle', 'skeletal muscle', 'voluntary muscle'], 'Cardiac muscle makes the heart beat.'],
          ['Which joints let bones move in all directions?', 'the shoulder and the hip', ['the skull and the ribs', 'the knee only', 'the fingers only'], 'Shoulder and hip joints move in all directions.'],
          ['Which part of the skeleton protects the heart and lungs?', 'the rib cage', ['the skull', 'the hip', 'the knee'], 'The ribs make a cage around the heart and lungs.']
        ])
      },
      {
        id: 'sc-breath', icon: '🫁', title: 'Breathing', intro: 'How air gets in and out of your body.',
        blocks: [
          { h: 'The path of air', p: 'Air goes in through the nose or mouth, past the <b>larynx</b>, down the <b>trachea</b> and into the <b>lungs</b>.' },
          { v: pics([P('👃', 'Nose', 'air comes in'), P('🗣️', 'Larynx', 'makes the voice'), P('🫁', 'Lungs', 'take in oxygen')]) },
          { h: 'Larynx and trachea', p: 'The <b>larynx</b> is the organ where the <b>voice</b> is produced. The <b>trachea</b> is also called the <b>windpipe</b>. It carries air to the lungs.' },
          { h: 'The diaphragm', p: 'The <b>diaphragm</b> is a dome-shaped muscle below the lungs. It helps us breathe.' },
          { h: 'Breathing in and out', p: 'When we <b>inhale</b>, the rib cage moves <b>up</b> and the diaphragm <b>contracts</b>, so air comes in. When we <b>exhale</b>, the rib cage moves <b>down</b> and the diaphragm <b>relaxes</b>, so air goes out.' },
          { h: 'What is in the air?', p: 'The air we breathe <b>in</b> has more <b>oxygen</b>. The air we breathe <b>out</b> has more <b>carbon dioxide</b>.' },
          { tip: 'Inhale = in, up, contracts. Exhale = out, down, relaxes.' }
        ],
        gen: pool([
          ['Where is the voice produced?', 'in the larynx', ['in the trachea', 'in the diaphragm', 'in the lungs'], 'The larynx is the voice box.'],
          ['What is another name for the windpipe?', 'the trachea', ['the larynx', 'the esophagus', 'the diaphragm'], 'Trachea and windpipe are the same tube.'],
          ['What does the diaphragm do when you inhale?', 'It contracts.', ['It relaxes.', 'It stops.', 'It disappears.'], 'When we breathe in, the diaphragm contracts.'],
          ['What does the diaphragm do when you exhale?', 'It relaxes.', ['It contracts.', 'It stops.', 'It moves to the heart.'], 'When we breathe out, the diaphragm relaxes.'],
          ['Which way does the rib cage move when you inhale?', 'up', ['down', 'it does not move', 'sideways only'], 'The rib cage moves up to make room for air.'],
          ['The air we breathe out has more…', 'carbon dioxide', ['oxygen', 'food', 'water only'], 'The body gives out carbon dioxide.'],
          ['The air we breathe in has more…', 'oxygen', ['carbon dioxide', 'smoke', 'blood'], 'We breathe in air that is rich in oxygen.'],
          ['What shape is the diaphragm?', 'a dome', ['a cube', 'a tube', 'a ring'], 'The diaphragm is a dome-shaped muscle below the lungs.']
        ])
      },
      {
        id: 'sc-heart', icon: '❤️', title: 'The heart and blood', intro: 'How blood travels around your body.',
        blocks: [
          { h: 'The heart', p: 'The heart is a pump with <b>four chambers</b>. The two upper chambers are the <b>atria</b>. The two lower chambers are the <b>ventricles</b>.' },
          { v: pics([P('❤️', 'Heart', 'pumps the blood'), P('➡️', 'Arteries', 'away from the heart'), P('⬅️', 'Veins', 'toward the heart')]) },
          { h: 'Blood vessels', p: '<b>Arteries</b> carry blood <b>away from</b> the heart. <b>Veins</b> carry blood from the body parts <b>toward</b> the heart.' },
          { h: 'To the lungs', p: 'The <b>right ventricle</b> pumps blood from the heart to the <b>lungs</b>. There the blood picks up oxygen.' },
          { h: 'What blood does', p: 'Blood carries <b>oxygen</b> and <b>digested food</b> to every part of the body.' },
          { tip: 'Arteries start with A, like Away. Arteries carry blood Away from the heart.' }
        ],
        gen: pool([
          ['What are the two lower chambers of the heart called?', 'the ventricles', ['the atria', 'the valves', 'the veins'], 'The lower chambers are the ventricles.'],
          ['Arteries carry blood…', 'away from the heart', ['toward the heart', 'to the stomach only', 'out of the body'], 'Arteries take blood away from the heart.'],
          ['Veins carry blood…', 'toward the heart', ['away from the heart', 'to the lungs only', 'to the skin only'], 'Veins bring blood back to the heart.'],
          ['Which chamber pumps blood to the lungs?', 'the right ventricle', ['the left ventricle', 'the left atrium', 'the right atrium'], 'The right ventricle sends blood to the lungs.'],
          ['What does blood carry around the body?', 'oxygen and digested food', ['bones', 'air only', 'sound'], 'Blood delivers oxygen and digested food.'],
          ['How many chambers does the heart have?', 'four', ['two', 'three', 'six'], 'Two atria and two ventricles make four chambers.'],
          ['Which blood vessels bring blood back to the heart?', 'veins', ['arteries', 'nerves', 'muscles'], 'Veins carry blood toward the heart.']
        ])
      },
      {
        id: 'sc-digest', icon: '🍎', title: 'Digestion', intro: 'The journey of food through your body.',
        blocks: [
          { h: 'Where it starts', p: '<b>Digestion starts in the mouth.</b> Teeth break the food and saliva makes it soft.' },
          { v: pics([P('👄', 'Mouth', 'digestion starts'), P('🥣', 'Stomach', 'mixes the food'), P('➰', 'Small intestine', 'food enters the blood')]) },
          { h: 'The stomach', p: 'Food goes down the <b>esophagus</b> to the <b>stomach</b>. The stomach is made of <b>smooth muscle</b>. It mixes the food.' },
          { h: 'The small intestine', p: 'The <b>small intestine</b> is about <b>7 meters</b> long. Digested food is <b>absorbed into the blood</b> through its walls.' },
          { h: 'The large intestine', p: 'The <b>large intestine</b> is wider but much shorter. It takes water back from the food that is left.' },
          { tip: 'The small intestine is the long one, about 7 meters. "Small" means narrow, not short.' }
        ],
        gen: pool([
          ['Where does digestion start?', 'in the mouth', ['in the stomach', 'in the small intestine', 'in the large intestine'], 'Teeth and saliva begin digestion in the mouth.'],
          ['Where is digested food absorbed into the blood?', 'in the small intestine', ['in the large intestine', 'in the stomach', 'in the mouth'], 'Food passes through the walls of the small intestine into the blood.'],
          ['Which part is about 7 meters long?', 'the small intestine', ['the large intestine', 'the stomach', 'the esophagus'], 'The small intestine is about 7 meters long.'],
          ['Which tube carries food from the mouth to the stomach?', 'the esophagus', ['the trachea', 'the larynx', 'the artery'], 'Food goes down the esophagus.'],
          ['What kind of muscle is the stomach made of?', 'smooth muscle', ['cardiac muscle', 'skeletal muscle', 'bone'], 'The stomach has smooth muscle.'],
          ['What helps break food in the mouth?', 'teeth and saliva', ['the lungs', 'the heart', 'the skull'], 'Teeth cut the food and saliva softens it.'],
          ['"The large intestine is about 7 meters long." True or false?', 'False', ['True'], 'It is the small intestine that is about 7 meters long.']
        ])
      },
      {
        id: 'sc-nerve', icon: '🧠', title: 'Nerves, senses and staying healthy', intro: 'How your body feels, reacts and protects itself.',
        blocks: [
          { h: 'The nervous system', p: 'The <b>brain</b> controls the body. The <b>spinal cord</b> carries messages between the brain and the rest of the body.' },
          { v: pics([P('👂', 'Ear', 'sound'), P('👁️', 'Eye', 'light'), P('👃', 'Nose', 'smell'), P('👅', 'Tongue', 'taste'), P('✋', 'Skin', 'touch')]) },
          { h: 'Receptors', p: 'A <b>receptor</b> is a part of the body that <b>receives information</b>. The <b>ear</b> senses sound vibrations. The <b>skin</b> is the receptor for touch and feeling.' },
          { h: 'Reflexes', p: 'A <b>reflex</b> is a very quick automatic action. It happens <b>without thinking</b>, like pulling your hand away from something hot.' },
          { h: 'Staying healthy', p: '<b>Skin</b> is the body\'s <b>first defense against germs</b>. Daily <b>exercise</b>, healthy food and enough sleep keep the body healthy.' },
          { tip: 'A reflex is faster than thinking. Your body acts first and you notice afterwards.' }
        ],
        gen: pool([
          ['What carries messages between the brain and the body?', 'the spinal cord', ['the diaphragm', 'the heart', 'the stomach'], 'The spinal cord links the brain to the rest of the body.'],
          ['Which sense organ senses sound vibrations?', 'the ear', ['the nose', 'the tongue', 'the eye'], 'The ear picks up sound vibrations.'],
          ['Which sense organ is the receptor for touch?', 'the skin', ['the eye', 'the tongue', 'the ear'], 'We feel touch through the skin.'],
          ['What is a reflex?', 'a very quick automatic action', ['a slow, planned action', 'a kind of bone', 'a blood vessel'], 'A reflex happens without thinking.'],
          ['What is a receptor?', 'a body part that receives information', ['a person who studies animals', 'a tube for air', 'a chamber of the heart'], 'Receptors take in information from around us.'],
          ['What is the body\'s first defense against germs?', 'the skin', ['the bones', 'the hair', 'the teeth'], 'Skin keeps germs out of the body.'],
          ['Which habit keeps your body healthy?', 'getting daily exercise', ['eating lots of sugary foods', 'staying up all night', 'never drinking water'], 'Exercise every day keeps the body healthy.'],
          ['You touch something hot and pull your hand away at once. This is a…', 'reflex', ['migration', 'life cycle', 'camouflage'], 'It is automatic and very quick, so it is a reflex.']
        ])
      },
      {
        id: 'sc-animals', icon: '🦊', title: 'Animals: life cycles and adaptations', intro: 'How animals grow, survive and behave.',
        blocks: [
          { h: 'Life cycle', p: 'Animals are born, grow into adults and eventually die. This is called a <b>life cycle</b>. Some animals, like <b>birds</b>, lay eggs.' },
          { h: 'Adaptations', p: '<b>Adaptations</b> are characteristics that help organisms survive in their environment.' },
          { v: pics([P('🦆', 'Duck', 'webbed feet to swim'), P('🐟', 'Fish', 'fins to swim'), P('🦢', 'Egret', 'long beak to pick food from water')]) },
          { h: 'Camouflage', p: '<b>Camouflage</b> is coloring and patterns that help an animal blend in with its environment. The <b>arctic fox</b> has <b>white</b> fur in winter to blend in with the snow, and <b>brown or gray</b> fur in warmer months to blend in with rocks and plants.' },
          { v: pics([P('❄️', 'Hibernation', 'inactive in winter'), P('🕊️', 'Migration', 'moving to another area'), P('🦁', 'Learning', 'cubs watch their parents')]) },
          { h: 'Behaviour', p: '<b>Hibernation</b> is a period of inactivity during winter. <b>Migration</b> is the movement of animals from one area to another at different times of the year. Lion cubs <b>learn</b> to hunt by observing their parents.' },
          { h: 'Teeth and scientists', p: 'Animals that eat only plants have <b>flat</b> teeth for grinding. Meat eaters have long sharp teeth. A <b>zoologist</b> is a person who studies animals.' },
          { tip: 'Hibernation = staying and sleeping. Migration = moving away.' }
        ],
        gen: pool([
          ['Being born, growing up and dying is called a…', 'life cycle', ['migration', 'adaptation', 'reflex'], 'These stages together are the life cycle.'],
          ['Which of these animals lays eggs?', 'a bird', ['a cow', 'a human', 'a lion'], 'Birds lay eggs.'],
          ['What do we call characteristics that help organisms survive?', 'adaptations', ['reflexes', 'receptors', 'joints'], 'Adaptations help living things survive where they live.'],
          ['Why do ducks have webbed feet?', 'to swim in water', ['to grip branches', 'to catch prey', 'to dig holes'], 'Webbed feet push against the water like paddles.'],
          ['What is camouflage?', 'coloring that helps an animal blend in', ['sleeping all winter', 'moving to a warmer place', 'learning from parents'], 'Camouflage helps an animal hide in its surroundings.'],
          ['What is hibernation?', 'a period of inactivity during winter', ['moving from one area to another', 'changing fur color', 'laying eggs'], 'Hibernating animals stay inactive through winter.'],
          ['What is migration?', 'moving from one area to another during the year', ['sleeping all winter', 'blending in with the snow', 'growing into an adult'], 'Migrating animals travel at certain times of the year.'],
          ['What color is the arctic fox in winter?', 'white', ['brown', 'gray', 'black'], 'White fur blends in with the snow.'],
          ['Who studies animals?', 'a zoologist', ['a dentist', 'a pilot', 'a baker'], 'A zoologist is a scientist who studies animals.'],
          ['How do lion cubs learn to hunt?', 'by observing their parents', ['by sleeping all day', 'by migrating', 'by hibernating'], 'Cubs watch their parents and copy them.'],
          ['What helps fish swim?', 'fins', ['webbed feet', 'long beaks', 'thorns'], 'Fish use fins to move in water.']
        ])
      },
      {
        id: 'sc-plants', icon: '🌱', title: 'Plants', intro: 'The parts of a plant and what each one does.',
        blocks: [
          { v: pics([P('🌿', 'Leaves', 'gases and water pass through'), P('🌾', 'Stem', 'supports and carries'), P('🥕', 'Roots', 'absorb water')]) },
          { h: 'Roots', p: '<b>Roots</b> absorb <b>water and nutrients</b> from the soil. They also hold the plant in the ground.' },
          { h: 'Stems', p: 'The <b>stem</b> gives <b>support</b> to the plant. It carries water and minerals from the roots to the <b>leaves</b>.' },
          { h: 'Leaves', p: 'Leaves have <b>tiny holes</b> that allow <b>gases and water</b> to pass through.' },
          { h: 'A desert plant', p: 'A <b>cactus</b> has thorn-like leaves. They help the plant <b>reduce water loss</b> in the desert.' },
          { tip: 'Water travels upward: roots, then stem, then leaves.' }
        ],
        gen: pool([
          ['Which part of a plant absorbs water from the soil?', 'the roots', ['the leaves', 'the stem', 'the flowers'], 'Roots take in water and nutrients.'],
          ['Where does the stem carry water and minerals?', 'to the leaves', ['to the soil', 'to the seeds only', 'to the roots'], 'The stem carries water up from the roots to the leaves.'],
          ['What passes through the tiny holes in leaves?', 'gases and water', ['soil and rocks', 'seeds', 'roots'], 'Gases and water move in and out through the tiny holes.'],
          ['Which part gives support to the plant?', 'the stem', ['the petals', 'the seeds', 'the soil'], 'The stem holds the plant up.'],
          ['Why does a cactus have thorn-like leaves?', 'to reduce water loss', ['to swim', 'to catch insects', 'to grow faster'], 'Thin thorns lose much less water than wide leaves.'],
          ['What do roots absorb besides water?', 'nutrients', ['sunlight', 'seeds', 'sound'], 'Roots absorb water and nutrients.'],
          ['In which order does water travel in a plant?', 'roots, stem, leaves', ['leaves, stem, roots', 'stem, roots, leaves', 'leaves, roots, stem'], 'Water enters at the roots and moves up.']
        ])
      }
    ];

    /* ── the revision sheet ── */
    section('Part 1 — Choose the correct answer', '🔘');
    const C = (k, q, opts, a, why, tip) => add(k, q, opts, a, why, 'We must choose the one correct answer from the three choices.', tip || 'Read the sentence with each choice in the blank and keep the one that is true.');
    C('sc-skeleton', 'Organs that work together to perform a particular job form an ______.', ['organ system', 'skeleton', 'joint'], 0, 'One organ cannot do the job alone. Several organs working together make an <b>organ system</b>.');
    C('sc-skeleton', 'The skull protects the ______.', ['heart', 'lungs', 'brain'], 2, 'The skull is the hard bone of the head, and the brain is inside it.');
    C('sc-skeleton', 'Muscles that we cannot control are called ______ muscles.', ['voluntary', 'involuntary', 'skeletal'], 1, 'Voluntary muscles are the ones we control. The ones that work by themselves are <b>involuntary</b>.');
    C('sc-breath', 'The organ where the voice is produced is the ______.', ['trachea', 'larynx', 'diaphragm'], 1, 'The <b>larynx</b> is the voice box. The trachea only carries air.');
    C('sc-breath', 'When you inhale, your diaphragm ______.', ['contracts', 'relaxes', 'stops'], 0, 'Breathing in: the rib cage moves up and the diaphragm <b>contracts</b>, so air comes in.');
    C('sc-heart', 'Arteries are blood vessels that carry blood ______.', ['toward the heart', 'to the stomach', 'away from the heart'], 2, 'Arteries carry blood <b>away from</b> the heart. Veins bring it back.');
    C('sc-digest', 'Digestion starts in the ______.', ['stomach', 'mouth', 'small intestine'], 1, 'Teeth and saliva begin to break food down in the <b>mouth</b>.');
    C('sc-nerve', 'Which part of the nervous system carries messages between the brain and the rest of the body?', ['the spinal cord', 'the diaphragm', 'the heart'], 0, 'The <b>spinal cord</b> is the pathway for messages to and from the brain.', 'Only one of the choices belongs to the nervous system.');
    C('sc-nerve', 'The sense organ that senses sound vibrations is the ______.', ['nose', 'tongue', 'ear'], 2, 'We hear with the <b>ear</b>. The nose smells and the tongue tastes.');
    C('sc-nerve', 'Which of the following helps keep your body healthy?', ['eating lots of sugary foods', 'getting daily exercise', 'staying up all night'], 1, 'Daily <b>exercise</b> keeps the body healthy. Too much sugar and too little sleep do the opposite.');
    C('sc-animals', 'Animals are born, grow into adults, and eventually die. This is called a ______.', ['adaptation', 'migration', 'life cycle'], 2, 'The stages of an animal\'s life, from birth to death, are its <b>life cycle</b>.');
    C('sc-animals', 'Which of the following animals lay eggs?', ['birds', 'cows', 'humans'], 0, '<b>Birds</b> lay eggs. Cows and humans give birth to live young.');
    C('sc-animals', 'Characteristics that help organisms survive in their environment are called ______.', ['reflexes', 'adaptations', 'receptors'], 1, '<b>Adaptations</b> are body parts or behaviours that help a living thing survive.');
    C('sc-animals', 'Ducks have webbed feet to help them ______.', ['grip branches', 'catch prey', 'swim in water'], 2, 'Webbed feet work like paddles, so they help ducks <b>swim</b>.');
    C('sc-animals', 'The coloring and patterns that help an animal blend in with its environment are called ______.', ['camouflage', 'hibernation', 'migration'], 0, 'Blending in with the surroundings is <b>camouflage</b>.');
    C('sc-animals', 'Lion cubs learn to hunt by ______.', ['sleeping all day', 'observing their parents', 'migrating'], 1, 'Cubs <b>watch their parents</b> and copy what they do.');
    C('sc-plants', 'Which part of a plant absorbs water and nutrients from the soil?', ['leaves', 'stems', 'roots'], 2, 'The <b>roots</b> are in the soil, so they take in the water and nutrients.');
    C('sc-plants', 'Stems carry water and minerals from the roots to the ______.', ['leaves', 'soil', 'seeds'], 0, 'Water moves up: roots, then stem, then <b>leaves</b>.');
    C('sc-skeleton', 'The stomach is an example of a ______ muscle.', ['smooth', 'cardiac', 'skeletal'], 0, 'Organs like the stomach are made of <b>smooth</b> muscle. Cardiac muscle is only in the heart.');
    C('sc-breath', 'The windpipe is also known as the ______.', ['esophagus', 'trachea', 'larynx'], 1, 'Windpipe is the everyday name for the <b>trachea</b>. The esophagus carries food, not air.');
    C('sc-breath', 'Air that we breathe out has ______ than air that we breathe in.', ['more oxygen', 'less carbon dioxide', 'more carbon dioxide'], 2, 'The body uses oxygen and gives out carbon dioxide, so the air we breathe out has <b>more carbon dioxide</b>.');
    C('sc-heart', 'Blood is pumped from the heart to the lungs by the ______.', ['right ventricle', 'left atrium', 'left ventricle'], 0, 'The <b>right ventricle</b> pumps blood to the lungs to pick up oxygen.');
    C('sc-digest', 'Digested food is absorbed into the blood through the walls of the ______.', ['large intestine', 'small intestine', 'stomach'], 1, 'Digested food passes into the blood through the walls of the <b>small intestine</b>.');
    C('sc-nerve', 'Which sense organ is a receptor for touch and feeling?', ['skin', 'eye', 'tongue'], 0, 'We feel touch through the <b>skin</b>.');
    C('sc-animals', 'The egret has a long beak to help it ______.', ['crack seeds', 'tear meat', 'pick up food from water'], 2, 'An egret stands in shallow water, and its long beak lets it <b>pick up food from the water</b>.');
    C('sc-plants', 'Leaves have tiny holes that allow ______ to pass through.', ['soil and rocks', 'seeds', 'gases and water'], 2, 'The tiny holes let <b>gases and water</b> move in and out of the leaf.');

    section('Part 2 — Complete the sentences', '✏️');
    const F = (k, q, opts, a, why) => add(k, q, opts, a, why, 'We must complete the sentence with the right word from the word box.', 'The word box is: hibernation, valves, diaphragm, camouflage, ventricles, fins, water, bones. Find the word that makes the sentence true.');
    F('sc-heart', 'The lower two chambers of the heart are called the ______.', ['valves', 'ventricles', 'bones', 'fins'], 1, 'The heart has two upper chambers, the atria, and two lower chambers, the <b>ventricles</b>.');
    F('sc-breath', 'The ______ is a dome-shaped muscle below the lungs that helps us breathe.', ['diaphragm', 'camouflage', 'ventricles', 'hibernation'], 0, 'The dome-shaped breathing muscle under the lungs is the <b>diaphragm</b>.');
    F('sc-animals', 'A period of inactivity for animals during winter is called ______.', ['camouflage', 'water', 'hibernation', 'valves'], 2, 'Staying inactive through the winter is <b>hibernation</b>.');
    F('sc-animals', 'Fish have ______ that help them swim in water.', ['bones', 'valves', 'water', 'fins'], 3, 'Fish push through the water with their <b>fins</b>.');
    F('sc-plants', 'Roots absorb ______ and nutrients from the soil.', ['water', 'fins', 'bones', 'camouflage'], 0, 'Roots take in <b>water</b> and nutrients.');
    F('sc-skeleton', 'The human skeleton has 206 ______.', ['valves', 'ventricles', 'bones', 'fins'], 2, 'A skeleton is made of <b>bones</b>, and humans have 206 of them.');

    section('Part 3 — Match each term', '🔗');
    const DESC = ['a person who studies animals', 'movement of animals from one area to another at different times of the year', 'blood vessels that carry blood from body parts toward the heart', 'a very quick automatic action that happens without thinking', 'coloring and patterns that help an animal blend in with its environment', 'a part of the body that receives information'];
    const M = (k, term, a, others, why) => { const opts = [DESC[a]].concat(others.map(i => DESC[i])); const pos = exam.length % 4, order = opts.slice(1); order.splice(pos, 0, opts[0]); add(k, `Match the term with its description: <b>${term}</b>`, order, pos, why, 'We must find the description that matches the term.', 'Say the term, then read each description and ask: is this what the word means?'); };
    M('sc-heart', 'Veins', 2, [0, 3, 5], 'Veins are blood vessels. They carry blood from the body parts <b>toward the heart</b>.');
    M('sc-nerve', 'Reflex', 3, [1, 4, 5], 'A reflex is a very quick automatic action. It happens <b>without thinking</b>.');
    M('sc-animals', 'Migration', 1, [4, 0, 3], 'Migration is the <b>movement of animals</b> from one area to another at different times of the year.');
    M('sc-animals', 'Zoologist', 0, [5, 2, 1], 'A zoologist is a <b>person who studies animals</b>.');
    M('sc-animals', 'Camouflage', 4, [1, 3, 2], 'Camouflage is coloring and patterns that help an animal <b>blend in</b>.');
    M('sc-nerve', 'Receptor', 5, [0, 4, 2], 'A receptor is a part of the body that <b>receives information</b>.');

    section('Part 4 — True or False', '✅');
    const T = (k, q, isTrue, why) => add(k, q, TF, isTrue ? 0 : 1, why, 'We must decide whether the sentence is true or false.', 'Check every detail in the sentence. If one detail is wrong, the whole sentence is false.');
    T('sc-skeleton', 'The human body has about 650 bones.', false, 'The body has <b>206 bones</b>. About 650 is the number of muscles.');
    T('sc-heart', 'Blood carries oxygen and digested food throughout the body.', true, 'This is the job of the blood: it delivers oxygen and digested food to every part of the body.');
    T('sc-digest', 'The large intestine is about 7 meters long.', false, 'It is the <b>small</b> intestine that is about 7 meters long. The large intestine is much shorter.');
    T('sc-plants', 'A cactus has thorn-like leaves that help reduce water loss.', true, 'Thin thorns lose far less water than wide leaves, which helps the cactus in the desert.');
    T('sc-skeleton', 'Joints like the shoulder and hip help bones move in all directions.', true, 'The shoulder and hip are joints that let the arm and leg move in all directions.');
    T('sc-breath', 'The air we breathe in has more carbon dioxide than the air we breathe out.', false, 'It is the other way round. The air we breathe <b>out</b> has more carbon dioxide.');
    T('sc-nerve', 'A reflex happens only after we think about it.', false, 'A reflex is automatic. It happens <b>without thinking</b>.');
    T('sc-nerve', 'Skin is the body\'s first defense against germs.', true, 'Skin covers the body and keeps germs out.');
    T('sc-animals', 'Animals that eat only plants have long sharp teeth.', false, 'Plant eaters have <b>flat</b> teeth for grinding. Long sharp teeth belong to meat eaters.');
    T('sc-plants', 'The stem gives support to the plant.', true, 'The stem holds the plant up and carries water to the leaves.');

    section('Part 5 — Written answers', '📝');
    const W = (k, q, opts, a, why) => add(k, q, opts, a, why, 'This is a written question. Here we choose the answer that is complete and correct, then you can practise writing it.', 'A good written answer mentions every part the question asks about.');
    W('sc-breath', 'Describe how the rib cage and diaphragm help us breathe.', ['When we inhale, the rib cage moves down and the diaphragm relaxes, so air comes in.', 'When we inhale, the rib cage moves up and the diaphragm contracts, so air comes in. When we exhale, the rib cage moves down and the diaphragm relaxes, so air goes out.', 'The rib cage and the diaphragm do not move when we breathe.'], 1, 'Inhale: rib cage <b>up</b>, diaphragm <b>contracts</b>, air comes in. Exhale: rib cage <b>down</b>, diaphragm <b>relaxes</b>, air goes out.');
    W('sc-animals', 'Explain how the arctic fox\'s coat changes color to keep it safe.', ['It has white fur in winter to blend in with the snow, and brown or gray fur in warmer months to blend in with the rocks and plants.', 'It has brown fur in winter to stay warm, and white fur in summer to stay cool.', 'Its fur is always white, so it hides in the snow all year.'], 0, 'This is camouflage. <b>White</b> fur matches the winter snow, and <b>brown or gray</b> fur matches the rocks and plants in warmer months.');

    D[4].subjects.science = { id: 'science', title: 'Science', icon: '🔬', examTitle: 'First Semester Revision Sheet', lessons, exam, sections };
  })();

  /* ═════════════════════════ GRADE 6 ═════════════════════════ */
  (function () {
    const { exam, sections, section, add } = maker();
    // energy diagrams (drawn, theme-aware)
    const graph = exo => { const r = exo ? 78 : 128, p = exo ? 128 : 78, c = exo ? '#D9534F' : '#2E7BD6';
      return `<svg viewBox="0 0 260 180" style="width:100%;max-width:300px;height:auto" role="img" aria-label="Energy diagram"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M34 12v146h214"/><path d="M29 20l5-9 5 9M240 153l9 5-9 5" stroke-linejoin="round"/></g><path d="M46 ${r}h44C112 ${r} 112 26 138 26s24 ${p - 26} 52 ${p - 26}h44" fill="none" stroke="currentColor" stroke-width="3"/><path d="M90 ${r}h100M120 ${p}h70" stroke="currentColor" stroke-dasharray="4 4" stroke-width="1" opacity=".55" fill="none"/><path d="M160 ${r}V${p}" stroke="${c}" stroke-width="3"/><path d="M155 ${exo ? p - 8 : p + 8}l5 ${exo ? 8 : -8} 5 ${exo ? -8 : 8}" fill="none" stroke="${c}" stroke-width="3"/><g font-size="12" font-weight="700" fill="currentColor"><text x="46" y="${r + 16}">Reactants</text><text x="186" y="${p + 16}">Products</text><text x="128" y="174" text-anchor="middle">Reaction progress</text><text x="14" y="90" transform="rotate(-90 14 90)" text-anchor="middle">Energy</text></g></svg>`; };
    const G = exo => ({ kind: 'expr', html: graph(exo) });
    const lessons = [
      {
        id: 's6-eco', icon: '🌍', title: 'Ecosystems: living and non-living parts', intro: 'What an ecosystem is made of.',
        blocks: [
          { h: 'Ecosystem', p: 'An <b>ecosystem</b> is all the living things in a place together with the non-living things around them. Organisms interact with each other and with their environment, and they all depend on it.' },
          { v: pics([P('🌿', 'Biotic', 'living: plants, animals, bacteria'), P('☀️', 'Abiotic', 'non-living: sunlight, water, soil')]) },
          { h: 'Biotic factors', p: '<b>Biotic factors</b> are the <b>living</b> parts of an ecosystem: plants, animals, humans, fungi and bacteria. <b>Grass</b> is biotic.' },
          { h: 'Abiotic factors', p: '<b>Abiotic factors</b> are the <b>non-living</b> parts: <b>sunlight</b>, <b>water</b>, <b>temperature</b>, soil and air. Plants depend on them: they need water, soil, sunlight and air to survive.' },
          { h: 'Living with non-living', p: 'A plant that absorbs sunlight is an interaction between a <b>biotic</b> factor, the plant, and an <b>abiotic</b> factor, the sunlight.' },
          { v: pics([P('🐟', 'Population', 'one species in an area'), P('🐟🐸🌱', 'Community', 'all the species together'), P('🏞️', 'Ecosystem', 'community + non-living parts')]) },
          { h: 'Population and community', p: 'A <b>population</b> is all the members of <b>one species</b> in a given area. A <b>community</b> is <b>all the different</b> populations living together, like all the fish, amphibians and plants in a pond.' },
          { tip: 'Bio means life. Biotic = living. A-biotic = not living.' }
        ],
        gen: pool([
          ['Which of these is a biotic factor?', 'grass', ['water', 'sunlight', 'soil'], 'Grass is alive, so it is biotic.'],
          ['Which of these is an abiotic factor?', 'temperature', ['a rabbit', 'a tree', 'bacteria'], 'Temperature is not alive, so it is abiotic.'],
          ['Which of these is an abiotic factor?', 'sunlight', ['herbs', 'fungi', 'bacteria'], 'Sunlight is a non-living part of the ecosystem.'],
          ['All members of one species in an area form a…', 'population', ['community', 'habitat', 'ecosystem'], 'One species in one area is a population.'],
          ['All the different populations living together form a…', 'community', ['population', 'habitat', 'species'], 'Many populations together make a community.'],
          ['Which shows a biotic factor interacting with an abiotic factor?', 'a plant absorbing sunlight', ['a snake eating a mouse', 'two lions competing for food', 'a rock shattered by the wind'], 'The plant is living and the sunlight is not.'],
          ['Why do plants depend on abiotic factors?', 'They need water, soil, sunlight and air to survive.', ['They need other animals to hunt.', 'They do not need anything.', 'They need only bacteria.'], 'Water, soil, sunlight and air are all abiotic.'],
          ['Is water biotic or abiotic?', 'abiotic', ['biotic'], 'Water is not alive, so it is abiotic.'],
          ['Which pair are both biotic factors?', 'animals and plants', ['water and soil', 'sunlight and air', 'temperature and rocks'], 'Animals and plants are living things.']
        ])
      },
      {
        id: 's6-feed', icon: '🍃', title: 'Who eats what', intro: 'Producers, consumers and decomposers.',
        blocks: [
          { v: pics([P('🌱', 'Producer', 'makes its own food'), P('🐇', 'Consumer', 'has to find its food'), P('🍄', 'Decomposer', 'feeds on dead remains')]) },
          { h: 'Producers and consumers', p: '<b>Producers</b> are living organisms that <b>make their own food</b>, like green plants. <b>Consumers</b> are living organisms that have to <b>find their food</b>. All animals are consumers.' },
          { v: pics([P('🐄', 'Herbivore', 'plants only: rabbit, cow'), P('🦁', 'Carnivore', 'animals only: lion, eagle'), P('🐻', 'Omnivore', 'both: bear, monkey')]) },
          { h: 'Three kinds of consumer', p: 'A <b>herbivore</b> eats only plants. A <b>carnivore</b> eats other animals. An <b>omnivore</b> eats both plants and animals.' },
          { h: 'Decomposers', p: '<b>Decomposers</b>, like fungi and bacteria, feed on the remains of dead organisms. When they feed, the <b>energy is transferred to the decomposers</b>.' },
          { tip: 'Herb = plant. Carni = meat. Omni = all.' }
        ],
        gen: pool([
          ['Animals that eat only plants are called…', 'herbivores', ['carnivores', 'omnivores', 'decomposers'], 'Herbivores eat only plants.'],
          ['Animals that eat only meat are called…', 'carnivores', ['herbivores', 'omnivores', 'producers'], 'Carnivores eat other animals.'],
          ['Animals that eat both meat and plants are called…', 'omnivores', ['herbivores', 'carnivores', 'decomposers'], 'Omnivores eat both.'],
          ['Which animal is a herbivore?', 'a rabbit', ['a lion', 'an eagle', 'a bear'], 'A rabbit eats only plants.'],
          ['Which animal is a carnivore?', 'a lion', ['a cow', 'a rabbit', 'a monkey'], 'A lion eats other animals.'],
          ['Which animal is an omnivore?', 'a bear', ['a cow', 'a lion', 'an eagle'], 'A bear eats both plants and animals.'],
          ['Which organisms make their own food?', 'producers', ['consumers', 'decomposers', 'carnivores'], 'Producers, like green plants, make their own food.'],
          ['Which is an example of a producer?', 'a green plant', ['a lion', 'a rabbit', 'a mushroom'], 'Green plants make their own food.'],
          ['What happens when decomposers feed on dead organisms?', 'Energy is transferred to the decomposers.', ['No energy is transferred.', 'The decomposers lose energy.', 'The energy disappears.'], 'Energy passes from the remains to the decomposers.']
        ])
      },
      {
        id: 's6-interact', icon: '🤝', title: 'How organisms interact', intro: 'Competition, predation and symbiosis.',
        blocks: [
          { h: 'Competition', p: '<b>Competition</b> happens when organisms need the same <b>limited resources</b>. Plants compete for <b>sunlight and water</b>. Animals compete for <b>food, water and shelter</b>.' },
          { v: pics([P('🦁', 'Predator', 'the hunter'), P('🦓', 'Prey', 'the hunted')]) },
          { h: 'Predation', p: 'In <b>predation</b>, one organism hunts another. The hunter is the <b>predator</b> and the hunted one is the <b>prey</b>. A lion hunting a zebra is predation.' },
          { h: 'Symbiosis', p: '<b>Symbiosis</b> is a close relationship between two different species. There are three kinds.' },
          { v: pics([P('🐝', 'Mutualism', 'both benefit'), P('🦈', 'Commensalism', 'one benefits, the other is not affected'), P('🪳', 'Parasitism', 'one benefits, the other is harmed')]) },
          { h: 'Mutualism', p: 'In <b>mutualism</b>, <b>both</b> organisms benefit. Examples: a bee pollinating a flower, a clownfish living among a sea anemone, and bacteria inside our digestive system.' },
          { h: 'Commensalism', p: 'In <b>commensalism</b>, one organism benefits and the other is <b>not affected</b>. Examples: an orchid growing on a tree, remora fish with a whale shark, and lichens on trees.' },
          { h: 'Parasitism', p: 'In <b>parasitism</b>, one organism benefits while the other is <b>harmed</b>. A <b>parasite</b> lives on or inside another organism and harms it. A tick feeding on a dog\'s blood is parasitism: the tick benefits and the dog is harmed.' },
          { tip: 'Ask two questions: does the first one benefit? What happens to the second one: helped, nothing, or harmed?' }
        ],
        gen: pool([
          ['In mutualism…', 'both organisms benefit', ['one benefits and the other is harmed', 'one benefits and the other is not affected', 'both are harmed'], 'Mutualism is good for both.'],
          ['In commensalism…', 'one benefits and the other is not affected', ['both organisms benefit', 'one benefits and the other is harmed', 'one kills the other'], 'Only one side gains, and the other does not mind.'],
          ['In parasitism…', 'one benefits and the other is harmed', ['both benefit', 'neither is affected', 'one benefits and the other is not affected'], 'The parasite gains and its host is harmed.'],
          ['A bee pollinating a flower is an example of…', 'mutualism', ['commensalism', 'parasitism', 'predation'], 'The bee gets food and the flower gets pollinated.'],
          ['An orchid growing on a tree is an example of…', 'commensalism', ['mutualism', 'parasitism', 'competition'], 'The orchid gains a place to live and the tree is not affected.'],
          ['A tick feeding on a dog is an example of…', 'parasitism', ['mutualism', 'commensalism', 'competition'], 'The tick benefits and the dog is harmed.'],
          ['Remora fish travelling with a whale shark is…', 'commensalism', ['mutualism', 'parasitism', 'predation'], 'The remoras benefit and the shark is not affected.'],
          ['A clownfish living among a sea anemone is…', 'mutualism', ['commensalism', 'parasitism', 'competition'], 'Both the clownfish and the anemone benefit.'],
          ['An organism that hunts another is a…', 'predator', ['prey', 'producer', 'decomposer'], 'The hunter is the predator.'],
          ['An organism that is hunted is…', 'prey', ['a predator', 'a producer', 'a parasite'], 'The hunted animal is the prey.'],
          ['Two trees growing side by side both need the same sunlight. This is…', 'competition', ['predation', 'mutualism', 'parasitism'], 'They need the same limited resource.'],
          ['What can animals compete for?', 'food, water and shelter', ['sunlight only', 'soil only', 'nothing'], 'Animals compete for all three.']
        ])
      },
      {
        id: 's6-pop', icon: '📈', title: 'Populations', intro: 'Why populations grow and shrink.',
        blocks: [
          { h: 'Growth', p: 'Population growth depends on the <b>birth rate</b> and the <b>death rate</b>. An <b>increase</b> in available resources may cause a population to <b>increase</b>.' },
          { v: pics([P('🍽️', 'Lack of food', 'fewer survive'), P('🦠', 'Disease', 'fewer survive'), P('🐺', 'Predators', 'fewer survive')]) },
          { h: 'Limiting factors', p: 'A <b>limiting factor</b> is something that limits a population from growing. A population may decrease because of disease, lack of food or predators.' },
          { h: 'Population density', p: '<b>Population density</b> is the number of organisms in a population in a unit of space.' },
          { h: 'Adaptation', p: 'An <b>adaptation</b> is a characteristic that gives an organism a <b>competitive advantage</b> to survive.' },
          { h: 'Invasive species', p: 'An <b>invasive species</b> is a non-native species that <b>crowds out</b> its native competitors.' },
          { tip: 'More births than deaths: the population grows. More deaths than births: it shrinks.' }
        ],
        gen: pool([
          ['Population growth depends on the birth rate and the…', 'death rate', ['rain rate', 'heart rate', 'reaction rate'], 'Births add members and deaths remove them.'],
          ['What may happen to a population when resources increase?', 'It may increase.', ['It must disappear.', 'It always stays the same.', 'It turns into another species.'], 'More food and space let more organisms survive.'],
          ['Something that stops a population from growing is a…', 'limiting factor', ['producer', 'pioneer', 'product'], 'Limiting factors hold a population back.'],
          ['Which can make a population decrease?', 'disease, lack of food and predators', ['more food only', 'more shelter only', 'more water only'], 'All three reduce the number that survive.'],
          ['The number of organisms in a unit of space is the population…', 'density', ['habitat', 'climate', 'resource'], 'Density tells how crowded a population is.'],
          ['A non-native species that crowds out native species is…', 'an invasive species', ['a pioneer species', 'a producer', 'a decomposer'], 'Invasive species take over from native ones.'],
          ['A characteristic that gives an organism an advantage to survive is…', 'an adaptation', ['a limiting factor', 'a succession', 'a product'], 'Adaptations help organisms compete and survive.']
        ])
      },
      {
        id: 's6-succ', icon: '🌋', title: 'Succession', intro: 'How an ecosystem changes after a disturbance.',
        blocks: [
          { h: 'Succession', p: '<b>Succession</b> is the predictable change of an ecosystem after a disturbance.' },
          { v: pics([P('🪨', 'Primary', 'starts with no soil'), P('🔥', 'Secondary', 'soil is already there'), P('🌱', 'Pioneers', 'the first to arrive')]) },
          { h: 'Primary succession', p: 'In <b>primary succession</b>, a new ecosystem forms where <b>soil did not exist</b>, for example on bare rock.' },
          { h: 'Secondary succession', p: 'In <b>secondary succession</b>, the <b>soil already exists</b>, for example after a forest fire. Primary succession takes a <b>longer time</b> than secondary succession.' },
          { h: 'Pioneer species', p: 'The early-arriving species in succession are called <b>pioneers</b>.' },
          { tip: 'Primary = no soil, slow. Secondary = soil is there, faster.' }
        ],
        gen: pool([
          ['The predictable change of an ecosystem after a disturbance is…', 'succession', ['competition', 'predation', 'migration'], 'This step-by-step change is succession.'],
          ['In which succession is there no soil at the start?', 'primary succession', ['secondary succession', 'both', 'neither'], 'Primary succession starts where soil did not exist.'],
          ['In which succession does the soil already exist?', 'secondary succession', ['primary succession', 'both', 'neither'], 'Secondary succession starts with soil already there.'],
          ['Which takes a longer time?', 'primary succession', ['secondary succession', 'They take the same time.'], 'Soil has to form first, so primary succession is slower.'],
          ['The first species to arrive in succession are called…', 'pioneers', ['predators', 'products', 'parasites'], 'Pioneers arrive first.'],
          ['A forest grows back after a fire. The soil is still there. This is…', 'secondary succession', ['primary succession', 'predation', 'parasitism'], 'The soil already exists, so it is secondary.'],
          ['Plants slowly appear on bare rock from a volcano. This is…', 'primary succession', ['secondary succession', 'competition', 'commensalism'], 'There was no soil, so it is primary.']
        ])
      },
      {
        id: 's6-chem', icon: '⚗️', title: 'Chemical reactions', intro: 'How new substances are made.',
        blocks: [
          { h: 'Reactants and products', p: 'A chemical reaction produces <b>new substances</b>. The substances present <b>before</b> the reaction are the <b>reactants</b>. The substances formed <b>after</b> it are the <b>products</b>.' },
          { v: pics([P('🫧', 'Bubbles', 'a gas forms'), P('🎨', 'Color change', 'a new color'), P('👃', 'Smell', 'a new smell'), P('🔥', 'Light and heat', 'energy given out')]) },
          { h: 'Signs of a chemical reaction', p: 'Signs that may show a chemical reaction: <b>bubbles</b> forming, a change in <b>color</b>, a change in <b>smell</b>, a <b>precipitate</b> forming, and <b>light and heat</b>.' },
          { h: 'Chemical or physical?', p: 'In a <b>chemical change</b>, new matter is formed. <b>Rusting iron</b> and <b>burning wood</b> are chemical changes. In a <b>physical change</b>, the matter stays the same. Melting ice, cutting paper and breaking glass are physical changes.' },
          { h: 'Conservation of matter', p: 'The <b>law of conservation of matter</b>: matter is neither <b>created</b> nor <b>destroyed</b> during a chemical reaction. So the total mass of the reactants <b>equals</b> the total mass of the products. If 20 grams of reactants react in a closed system, the products have a mass of 20 grams.' },
          { tip: 'Atoms do not disappear. They are only rearranged into new substances.' }
        ],
        gen: pool([
          ['The substances present before a reaction are the…', 'reactants', ['products', 'mixtures', 'pioneers'], 'Reactants are what you start with.'],
          ['The substances formed in a reaction are the…', 'products', ['reactants', 'elements', 'inhibitors'], 'Products are what the reaction makes.'],
          ['Which is a chemical change?', 'rusting iron', ['melting ice', 'cutting paper', 'breaking glass'], 'Rust is a new substance.'],
          ['Which is a physical change?', 'melting ice', ['rusting iron', 'burning wood', 'burning fuel'], 'Melted ice is still water.'],
          ['Why is burning wood a chemical change?', 'because new matter is formed', ['because the wood only changes shape', 'because nothing changes', 'because the wood melts'], 'Ash and gases are new substances.'],
          ['In a closed system, 30 g of reactants form how much product?', '30 g', ['0 g', '15 g', '60 g'], 'Mass is conserved, so the products also have 30 g.'],
          ['The law of conservation of matter says matter is…', 'neither created nor destroyed', ['created in every reaction', 'destroyed in every reaction', 'always lost'], 'The amount of matter stays the same.'],
          ['Which may be a sign of a chemical reaction?', 'a change in color', ['a change in shape only', 'being cut in half', 'being moved'], 'A new color can mean a new substance.'],
          ['What do bubbles show in a reaction?', 'a gas is being produced', ['the liquid is freezing', 'nothing is happening', 'the mass is lost'], 'Bubbles are gas forming.']
        ])
      },
      {
        id: 's6-energy', icon: '🔥', title: 'Energy in reactions', intro: 'Exothermic and endothermic changes.',
        blocks: [
          { h: 'Two directions', p: 'In a change, energy may be <b>released</b> or <b>absorbed</b>.' },
          { v: pics([P('🔥', 'Exothermic', 'releases energy'), P('🧊', 'Endothermic', 'absorbs energy')]) },
          { h: 'Exothermic', p: 'An <b>exothermic</b> reaction <b>releases</b> energy, so the surroundings become <b>warmer</b>. Examples: burning wood, and sodium reacting with water. <b>Condensation</b> and <b>freezing</b> also release energy. Forming bonds releases heat.' },
          { h: 'Endothermic', p: 'An <b>endothermic</b> process <b>absorbs</b> energy, so the surroundings may become <b>colder</b>. Examples: <b>melting</b> ice and <b>evaporation</b>. Photosynthesis is endothermic too, because it absorbs light energy.' },
          { h: 'Exothermic graph', p: 'In an exothermic reaction the <b>reactants have more energy</b> than the products. The line ends lower than it starts.' },
          { v: G(true) },
          { h: 'Endothermic graph', p: 'In an endothermic reaction the <b>products have more energy</b> than the reactants. The line ends higher than it starts.' },
          { v: G(false) },
          { h: 'Kinetic and potential energy', p: '<b>Kinetic energy</b> is the energy of <b>motion</b>. <b>Potential energy</b> is <b>stored</b> energy.' },
          { tip: 'Exo sounds like exit: energy goes out. Endo sounds like enter: energy goes in.' }
        ],
        gen: pool([
          ['An exothermic reaction…', 'releases energy', ['absorbs energy', 'has no energy change', 'stops all movement'], 'Exothermic means energy goes out.'],
          ['An endothermic process…', 'absorbs energy', ['releases energy', 'always produces light', 'has no energy change'], 'Endothermic means energy goes in.'],
          ['Burning wood is…', 'exothermic', ['endothermic', 'a physical change', 'freezing'], 'Burning gives out heat and light.'],
          ['Melting ice is…', 'endothermic', ['exothermic', 'combustion', 'a chemical change'], 'Ice must absorb heat to melt.'],
          ['During an exothermic reaction the surroundings usually become…', 'warmer', ['colder', 'darker', 'heavier'], 'The released energy warms the surroundings.'],
          ['During an endothermic process the surroundings may become…', 'colder', ['warmer', 'brighter', 'heavier'], 'Energy is taken in from the surroundings.'],
          ['Which two processes are endothermic?', 'evaporation and melting', ['condensation and freezing', 'burning and freezing', 'burning and condensation'], 'Both need heat to be absorbed.'],
          ['Which two processes are exothermic?', 'condensation and freezing', ['evaporation and melting', 'melting and burning', 'evaporation and freezing'], 'Both give out heat.'],
          ['Which has more energy in an exothermic reaction?', 'the reactants', ['the products', 'They are equal.'], 'Energy is released, so the products end up with less.', ],
          ['Which has more energy in an endothermic reaction?', 'the products', ['the reactants', 'They are equal.'], 'Energy is absorbed, so the products end up with more.'],
          ['Kinetic energy is the energy of…', 'motion', ['storage', 'color', 'smell'], 'Anything moving has kinetic energy.'],
          ['Stored energy is called…', 'potential energy', ['kinetic energy', 'sound energy', 'no energy'], 'Potential energy is energy that is stored.']
        ])
      },
      {
        id: 's6-rate', icon: '⏱️', title: 'Speed of a reaction', intro: 'What makes a reaction faster or slower.',
        blocks: [
          { v: pics([P('🌡️', 'Temperature', 'hotter = faster'), P('🧂', 'Surface area', 'powder = faster'), P('🧪', 'Concentration', 'more = faster'), P('⚡', 'Catalyst', 'speeds it up')]) },
          { h: 'Making it faster', p: 'Four things <b>increase</b> the speed of a chemical reaction: increasing the <b>temperature</b>, increasing the <b>surface area</b>, increasing the <b>concentration</b>, and adding a <b>catalyst</b>.' },
          { h: 'Surface area', p: 'Crushing a solid into a <b>powder</b> gives it more surface area, so the reaction is <b>faster</b>.' },
          { h: 'Making it slower', p: 'The rate <b>decreases</b> when the amount of a reactant is reduced, when the temperature is reduced, or when an <b>inhibitor</b> is added.' },
          { h: 'Catalyst and inhibitor', p: 'A <b>catalyst</b> speeds a reaction up. An <b>inhibitor</b> slows it down.' },
          { tip: 'More heat, more surface, more reactant, or a catalyst: faster. Less of them, or an inhibitor: slower.' }
        ],
        gen: pool([
          ['A solid is crushed into a powder. The rate will…', 'increase', ['decrease', 'stay the same'], 'Powder has more surface area.'],
          ['The temperature is lowered. The rate will…', 'decrease', ['increase', 'stay the same'], 'Cooler particles react more slowly.'],
          ['A catalyst is added. The rate will…', 'increase', ['decrease', 'stay the same'], 'A catalyst speeds the reaction up.'],
          ['An inhibitor is added. The rate will…', 'decrease', ['increase', 'stay the same'], 'An inhibitor slows the reaction down.'],
          ['The amount of a reactant is reduced. The rate will…', 'decrease', ['increase', 'stay the same'], 'Lower concentration means a slower reaction.'],
          ['The temperature is raised. The rate will…', 'increase', ['decrease', 'stay the same'], 'Heat makes reactions faster.'],
          ['What do we call a substance that slows a reaction down?', 'an inhibitor', ['a catalyst', 'a product', 'a pioneer'], 'Inhibitors slow reactions.'],
          ['What do we call a substance that speeds a reaction up?', 'a catalyst', ['an inhibitor', 'a reactant only', 'a parasite'], 'Catalysts speed reactions up.']
        ])
      }
    ];

    /* ── the final worksheet ── */
    const BOX = 'The word box is: exothermic, endothermic, condensation, freezing, death, increase, harmed, not affected, primary succession, both, products, pioneers, new, reactants, destroyed.';
    section('Question 1 — Complete', '✏️');
    const F = (k, q, opts, a, why) => add(k, q, opts, a, why, 'We must complete the sentence with the right word from the word box.', BOX + ' Find the word that makes the sentence true.');
    F('s6-energy', 'Sodium reacts violently with water, releasing light and heat. This reaction is an ______ reaction.', ['endothermic', 'exothermic', 'primary succession', 'new'], 1, 'The reaction <b>releases</b> light and heat. A reaction that releases energy is <b>exothermic</b>.');
    F('s6-energy', 'Evaporation and melting are considered as ______.', ['exothermic', 'products', 'endothermic', 'pioneers'], 2, 'A liquid must <b>absorb</b> heat to evaporate, and ice must absorb heat to melt. Absorbing energy is <b>endothermic</b>.');
    F('s6-energy', '______ and ______ are exothermic.', ['Evaporation and melting', 'Reactants and products', 'Condensation and freezing', 'Both and new'], 2, 'They are the opposite of evaporation and melting. A gas gives out heat when it condenses, and water gives out heat when it freezes.');
    F('s6-succ', 'Early arriving species in succession are called ______.', ['pioneers', 'products', 'reactants', 'harmed'], 0, 'The first species to arrive are the <b>pioneers</b>.');
    F('s6-succ', 'In ______ a new ecosystem is formed where the soil didn\'t exist.', ['condensation', 'freezing', 'death', 'primary succession'], 3, 'Starting with <b>no soil</b> is what makes it <b>primary</b> succession.');
    F('s6-pop', 'Population growth depends on birth rate and ______ rate.', ['increase', 'death', 'new', 'both'], 1, 'Births add to a population and deaths take away from it.');
    F('s6-pop', 'An increase in available resources may cause a population to ______.', ['increase', 'destroyed', 'harmed', 'freezing'], 0, 'With more food, water and space, more organisms survive, so the population may <b>increase</b>.');
    F('s6-interact', 'In mutualism, ______ organisms benefit.', ['new', 'harmed', 'both', 'not affected'], 2, 'Mutualism is the relationship where <b>both</b> sides gain.');
    F('s6-interact', 'In parasitism, one organism benefits while the other is ______.', ['not affected', 'harmed', 'both', 'new'], 1, 'The parasite gains and its host is <b>harmed</b>.');
    F('s6-interact', 'In commensalism, one organism benefits and the other is ______.', ['harmed', 'destroyed', 'not affected', 'both'], 2, 'In commensalism the second organism is neither helped nor harmed: it is <b>not affected</b>.');
    F('s6-chem', 'A chemical reaction produces ______ substances.', ['new', 'both', 'death', 'harmed'], 0, 'That is what makes a change chemical: <b>new</b> substances are formed.');
    F('s6-chem', 'The substances present before a reaction are called ______.', ['products', 'pioneers', 'reactants', 'endothermic'], 2, 'What you start with are the <b>reactants</b>.');
    F('s6-chem', 'The substances formed after a reaction are called ______.', ['reactants', 'products', 'pioneers', 'exothermic'], 1, 'What the reaction makes are the <b>products</b>.');
    F('s6-chem', 'Matter cannot be created or ______ in a chemical reaction.', ['increase', 'new', 'harmed', 'destroyed'], 3, 'This is the law of conservation of matter: matter is not created and not <b>destroyed</b>.');
    F('s6-chem', 'The total mass of reactants equals the total mass of ______.', ['products', 'pioneers', 'reactants', 'both'], 0, 'Because matter is conserved, the mass before equals the mass after: reactants equal <b>products</b>.');

    section('Question 2 — Scientific terms', '🔬');
    const S = (k, q, opts, a, why) => add(k, `Write the scientific term: <b>${q}</b>`, opts, a, why, 'We must give the scientific term that this sentence describes.', 'The word box is: inhibitor, exothermic reaction, endothermic reaction, law of conservation, invasive species, population, succession, adaptation, limiting factors. Pick the term that means exactly this.');
    S('s6-chem', 'Matter is neither created nor destroyed during a chemical reaction.', ['Law of conservation', 'Succession', 'Adaptation', 'Inhibitor'], 0, 'This sentence is the <b>law of conservation</b> of matter.');
    S('s6-energy', 'A chemical change that releases energy.', ['Endothermic reaction', 'Exothermic reaction', 'Inhibitor', 'Limiting factors'], 1, 'Releasing energy is <b>exothermic</b>.');
    S('s6-energy', 'A chemical change that absorbs energy.', ['Exothermic reaction', 'Population', 'Endothermic reaction', 'Succession'], 2, 'Absorbing energy is <b>endothermic</b>.');
    S('s6-pop', 'Characteristics that give an organism a competitive advantage to survive.', ['Invasive species', 'Limiting factors', 'Population', 'Adaptation'], 3, 'A characteristic that helps an organism survive is an <b>adaptation</b>.');
    S('s6-pop', 'A non-native species that crowds out its native competitors.', ['Invasive species', 'Population', 'Adaptation', 'Inhibitor'], 0, 'A species that comes from elsewhere and takes over is an <b>invasive species</b>.');
    S('s6-eco', 'All members of one species in a given area.', ['Succession', 'Population', 'Limiting factors', 'Invasive species'], 1, 'One species in one area is a <b>population</b>.');
    S('s6-pop', 'Something that limits a population from growing.', ['Adaptation', 'Succession', 'Limiting factors', 'Exothermic reaction'], 2, 'Things that hold a population back are <b>limiting factors</b>.');
    S('s6-succ', 'The predictable change of an ecosystem after a disturbance.', ['Population', 'Law of conservation', 'Adaptation', 'Succession'], 3, 'The step-by-step recovery of an ecosystem is <b>succession</b>.');

    section('Question 3 — Reaction speed and energy graphs', '📊');
    add('s6-rate', 'Which list gives factors that increase the speed of a chemical reaction?', ['Decreasing the temperature, adding an inhibitor, reducing the concentration', 'Increasing the temperature, increasing the surface area, increasing the concentration, adding a catalyst', 'Reducing the surface area, cooling the reactants, removing the catalyst', 'Adding an inhibitor, increasing the temperature, reducing the reactants'], 1, 'The four factors are: higher <b>temperature</b>, larger <b>surface area</b>, higher <b>concentration</b>, and a <b>catalyst</b>. Any three of them answer the question.', 'The question asks for factors that make a reaction faster.', 'Cross out any list that contains something that slows a reaction: cooling, an inhibitor, or less reactant.');
    const GR = (exo, q, opts, a, why) => add('s6-energy', q, opts, a, why, 'We must read the energy diagram.', 'Compare the two flat parts of the line. The left one is the reactants and the right one is the products. See which is higher.', G(exo));
    GR(true, 'Look at the graph. Which kind of reaction does it show?', ['Exothermic reaction', 'Endothermic reaction'], 0, 'The line ends <b>lower</b> than it starts, so energy was <b>released</b>. That is exothermic.');
    GR(true, 'In this graph, which has more energy?', ['The products', 'The reactants'], 1, 'The reactants line is higher than the products line, so the <b>reactants</b> have more energy.');
    GR(false, 'Look at the graph. Which kind of reaction does it show?', ['Exothermic reaction', 'Endothermic reaction'], 1, 'The line ends <b>higher</b> than it starts, so energy was <b>absorbed</b>. That is endothermic.');
    GR(false, 'In this graph, which has more energy?', ['The products', 'The reactants'], 0, 'The products line is higher than the reactants line, so the <b>products</b> have more energy.');
    const RT = (q, up, why) => add('s6-rate', `Will the rate of the reaction increase or decrease? <b>${q}</b>`, ['Increase', 'Decrease'], up ? 0 : 1, why, 'We must say whether the reaction becomes faster or slower.', 'Faster: more heat, more surface area, more reactant, or a catalyst. Slower: the opposite, or an inhibitor.');
    RT('A solid is crushed into a powder before reaction.', true, 'Powder has a much larger <b>surface area</b>, so the reaction is faster.');
    RT('The amount of one reactant is reduced.', false, 'Less reactant means a lower <b>concentration</b>, so the reaction is slower.');
    RT('The temperature of two reactants is reduced.', false, 'A lower <b>temperature</b> makes the reaction slower.');
    RT('A catalyst is added to a reaction.', true, 'A <b>catalyst</b> speeds a reaction up.');
    RT('An inhibitor is added to a reaction.', false, 'An <b>inhibitor</b> slows a reaction down.');

    section('Question 4 — Choose the correct answer', '🔘');
    const C = (k, q, opts, a, why, tip) => add(k, q, opts, a, why, 'We must choose the one correct answer.', tip || 'Read each choice and cross out the ones you know are wrong.');
    C('s6-eco', 'What is the term given to all members of the same species who live in a particular ecosystem?', ['The vital community', 'Population', 'Ecosystem'], 1, 'Members of the <b>same species</b> in one place form a <b>population</b>.');
    C('s6-eco', 'Which of the following is an example of an "abiotic factor" (non-living component) in an ecosystem?', ['Herbs', 'Bacteria', 'Sunlight', 'Fungi'], 2, 'Herbs, bacteria and fungi are alive. <b>Sunlight</b> is not, so it is abiotic.');
    C('s6-eco', 'Which of the following represents an interaction between a biological factor and an abiotic factor?', ['A snake eats a mouse.', 'A plant that absorbs sunlight.', 'A rock that is shattered by the wind.', 'Two lions competing for food.'], 1, 'The plant is living and the sunlight is non-living. The snake and the lions are living with living. The rock and wind are both non-living.', 'We need one living thing and one non-living thing in the same choice.');
    C('s6-feed', 'What happens when decomposers feed on the left-overs of dead creatures?', ['The energy is transferred to the decomposers', 'The energy isn\'t transferred to the decomposers', 'The energy before eating is equivalent to the energy after eating', 'The energy of the decomposers decreases after eating'], 0, 'Feeding passes energy on. The energy in the remains is <b>transferred to the decomposers</b>.');
    C('s6-feed', 'Animals that eat plants only are called ______.', ['Herbivores', 'Omnivores', 'Carnivores', 'Decomposers'], 0, 'Herb means plant. <b>Herbivores</b> eat only plants.');
    C('s6-feed', 'Animals that eat meat and plants are called ______.', ['Herbivores', 'Omnivores', 'Carnivores', 'Decomposers'], 1, 'Omni means all. <b>Omnivores</b> eat both.');
    C('s6-feed', 'Animals that eat meat only are called ______.', ['Herbivores', 'Omnivores', 'Carnivores', 'Decomposers'], 2, 'Carni means meat. <b>Carnivores</b> eat only meat.');
    C('s6-interact', 'An interaction in which two species interact and both get benefits', ['Commensalism', 'Mutualism', 'Parasite', 'Predator-prey'], 1, 'When <b>both</b> benefit, it is <b>mutualism</b>.');
    C('s6-interact', 'An interaction in which two species interact and one gets benefits while the other neither gets benefits nor harms', ['Commensalism', 'Mutualism', 'Parasite', 'Predator-prey'], 0, 'One benefits and the other is not affected: <b>commensalism</b>.');
    C('s6-interact', 'An organism that lives on or inside another and harms it', ['Commensalism', 'Mutualism', 'Parasite', 'Predator-prey'], 2, 'An organism that lives on or in another and harms it is a <b>parasite</b>.');
    C('s6-eco', 'All the different biological groups that live in an ecosystem (such as all fish, amphibians and plants in a pond) are called:', ['Ecosystem', 'Community', 'Population', 'Habitat'], 1, 'Many <b>different</b> groups living together form a <b>community</b>. A population is only one species.');
    C('s6-eco', 'Which of the following is a biotic factor?', ['Water', 'Sunlight', 'Grass', 'Soil'], 2, 'Biotic means living. Only <b>grass</b> is alive.');
    C('s6-eco', 'Which of the following is an abiotic factor?', ['Rabbit', 'Tree', 'Temperature', 'Bacteria'], 2, 'Abiotic means non-living. Only <b>temperature</b> is not alive.');
    C('s6-interact', 'Organisms compete when they need the same limited:', ['Resources', 'Species', 'Ecosystems', 'Habitats'], 0, 'Competition is about limited <b>resources</b> such as food, water and light.');
    C('s6-interact', 'Which resource can plants compete for?', ['Sunlight', 'Food', 'Water', 'Both sunlight and water'], 3, 'Plants make their own food, so they do not compete for food. They compete for <b>sunlight and water</b>.', 'Check whether more than one choice is true.');
    C('s6-interact', 'Animals may compete for:', ['Food', 'Water', 'Shelter', 'All of the above'], 3, 'Animals need food, water and shelter, and they compete for all of them.', 'Check whether more than one choice is true.');
    C('s6-eco', 'A group of organisms of the same species living in one area is called:', ['Ecosystem', 'Population', 'Community', 'Habitat'], 1, 'Same species, one area: a <b>population</b>.');
    C('s6-pop', 'The number of organisms in a population in a unit volume is called its:', ['Population density', 'Habitat', 'Climate', 'Resource'], 0, 'How many organisms there are in a unit of space is the <b>population density</b>.');
    C('s6-pop', 'A population may decrease because of:', ['Disease', 'Lack of food', 'Predators', 'All of the above'], 3, 'Disease, hunger and predators all reduce a population.', 'Check whether more than one choice is true.');
    C('s6-interact', 'In commensalism:', ['Both organisms are harmed', 'One benefits and the other is unaffected', 'Both organisms benefit', 'One organism kills the other'], 1, 'Commensalism: <b>one benefits</b> and the other is <b>unaffected</b>.');
    C('s6-interact', 'An interaction between two organisms can be:', ['Competition', 'Predation', 'Symbiosis', 'All of the above'], 3, 'Competition, predation and symbiosis are all ways organisms interact.', 'Check whether more than one choice is true.');
    C('s6-interact', 'When organisms need the same limited resources, they experience:', ['Competition', 'Cooperation', 'Photosynthesis', 'Decomposition'], 0, 'Needing the same limited resources leads to <b>competition</b>.');
    C('s6-interact', 'An organism that hunts another organism is called a:', ['Prey', 'Predator', 'Producer', 'Decomposer'], 1, 'The hunter is the <b>predator</b>.');
    C('s6-interact', 'An organism that is hunted is called:', ['Predator', 'Prey', 'Producer', 'Consumer'], 1, 'The hunted one is the <b>prey</b>.');
    C('s6-interact', 'Which of the following is an example of predation?', ['A lion hunting a zebra', 'Two trees competing for sunlight', 'A bee pollinating a flower', 'A bird building a nest'], 0, 'Predation is hunting. The lion is the predator and the zebra is the prey.');
    C('s6-chem', 'A chemical reaction produces:', ['New substances', 'Only a change in shape', 'No change', 'Only a change in size'], 0, 'A chemical reaction always makes <b>new substances</b>.');
    C('s6-chem', 'Which is an example of a chemical change?', ['Melting ice', 'Cutting paper', 'Rusting iron', 'Breaking glass'], 2, 'Rust is a new substance. The other three only change shape or state.');
    C('s6-chem', 'Bubbles may be evidence of:', ['Gas production', 'Freezing', 'Chemical reaction', 'Both gas production and chemical reaction'], 3, 'Bubbles are a gas being produced, and a gas forming is a sign of a chemical reaction. So both are right.', 'Check whether more than one choice is true.');
    C('s6-chem', 'The law of conservation of matter states that matter:', ['Can disappear', 'Can be created from nothing', 'Is conserved during a chemical reaction', 'Always changes its mass'], 2, 'Matter is <b>conserved</b>: not created and not destroyed.');
    C('s6-chem', 'In a chemical reaction, the total mass of reactants is:', ['Greater than products', 'Less than products', 'Equal to products', 'Always zero'], 2, 'Because matter is conserved, the two masses are <b>equal</b>.');
    C('s6-chem', 'Chemical reactions involve:', ['Matter still the same', 'A new matter formed', 'Only changes in shape', 'Only changes in size'], 1, 'In a chemical reaction <b>new matter</b> is formed.');
    C('s6-energy', 'Energy may be:', ['Released', 'Absorbed', 'Both released and absorbed', 'Neither released nor absorbed'], 2, 'Some changes release energy and others absorb it, so <b>both</b> can happen.', 'Check whether more than one choice is true.');
    C('s6-energy', 'An exothermic reaction:', ['Absorbs energy', 'Releases energy', 'Stops all movement', 'Produces no energy change'], 1, 'Exo means out. An exothermic reaction <b>releases</b> energy.');
    C('s6-energy', 'During an exothermic reaction, the surroundings usually:', ['Become warmer', 'Become colder', 'Remain unchanged', 'Disappear'], 0, 'The released energy heats the surroundings, so they become <b>warmer</b>.');
    C('s6-energy', 'Which two of these are examples of exothermic processes: burning wood, melting ice, evaporation, freezing water?', ['Burning wood and freezing water', 'Melting ice and evaporation', 'Burning wood and melting ice', 'Evaporation and freezing water'], 0, 'Burning wood and freezing water both <b>release</b> energy. Melting and evaporation absorb it. On the worksheet both of these are marked.', 'Decide for each one: does it give out heat or take heat in?');
    C('s6-energy', 'An endothermic process:', ['Releases energy', 'Absorbs energy', 'Produces no energy change', 'Always produces light'], 1, 'Endo means in. An endothermic process <b>absorbs</b> energy.');
    C('s6-energy', 'During an endothermic process, the surroundings may:', ['Become colder', 'Become warmer', 'Disappear', 'Stop moving'], 0, 'Energy is taken from the surroundings, so they become <b>colder</b>.');
    C('s6-energy', 'Which is an example of an endothermic process?', ['Burning wood', 'Melting ice', 'Rusting iron', 'Burning fuel'], 1, 'Ice must absorb heat to melt. The other three release heat.');
    C('s6-chem', 'Which of the following is a chemical change?', ['Melting chocolate', 'Rusting iron', 'Breaking glass', 'Freezing water'], 1, 'Only rusting makes a new substance.');
    C('s6-chem', 'The substances formed in a chemical reaction are called:', ['Reactants', 'Products', 'Elements', 'Mixtures'], 1, 'What a reaction forms are its <b>products</b>.');
    C('s6-chem', 'Matter is:', ['Created during reactions', 'Destroyed during reactions', 'Conserved during reactions', 'Always lost'], 2, 'Matter is <b>conserved</b> during reactions.');
    C('s6-energy', 'Burning wood is:', ['Endothermic', 'Exothermic', 'Freezing', 'Melting'], 1, 'Burning gives out heat and light, so it is <b>exothermic</b>.');
    C('s6-energy', 'Melting ice is:', ['Exothermic', 'Endothermic', 'Predation', 'Combustion'], 1, 'Ice absorbs heat to melt, so it is <b>endothermic</b>.');

    section('Question 5 — Mutualism or commensalism', '🤝');
    const K = (q, mut, why) => add('s6-interact', `Classify the interaction: <b>${q}</b>`, ['Mutualism', 'Commensalism'], mut ? 0 : 1, why, 'We must decide whether both organisms benefit, or only one.', 'Both benefit: mutualism. One benefits and the other is not affected: commensalism.');
    K('A bee pollinating a flower.', true, 'The bee gets nectar and the flower gets pollinated. <b>Both</b> benefit.');
    K('A clownfish living among sea anemone.', true, 'The clownfish gets protection and the anemone gets cleaned and defended. <b>Both</b> benefit.');
    K('An orchid plant growing on a tree.', false, 'The orchid gets a place in the light. The tree is <b>not affected</b>.');
    K('Bacteria inside our digestive system.', true, 'The bacteria get food and a home, and they help us digest. <b>Both</b> benefit.');
    K('Whale shark and remora fish.', false, 'The remoras get a ride and leftover food. The shark is <b>not affected</b>.');
    K('Lichens on trees.', false, 'The lichens get a place to grow. The tree is <b>not affected</b>.');

    section('Question 6 — Differences and short answers', '📝');
    const W = (k, q, opts, a, why, tip) => add(k, q, opts, a, why, 'This is a written question. Here we choose the answer that is correct, then you can practise writing it.', tip || 'A good answer says what is true for each of the two things.');
    W('s6-energy', 'Write one difference between kinetic energy and potential energy.', ['Kinetic energy is stored energy, and potential energy is the energy of motion.', 'Kinetic energy is the energy of motion, and potential energy is stored energy.', 'They are two names for the same energy.'], 1, '<b>Kinetic</b> energy belongs to things that are moving. <b>Potential</b> energy is stored and waiting to be used.');
    W('s6-succ', 'Write one difference between primary succession and secondary succession.', ['In primary succession there is no soil, while in secondary succession the soil already exists.', 'In primary succession the soil already exists, while in secondary succession there is no soil.', 'Primary succession is faster than secondary succession.'], 0, 'Primary starts with <b>no soil</b>. Secondary starts with soil already there. Primary also takes a longer time.');
    W('s6-interact', 'Write one difference between mutualism and commensalism.', ['In mutualism one organism is harmed. In commensalism both are harmed.', 'In mutualism only one organism benefits. In commensalism both benefit.', 'In mutualism both organisms benefit. In commensalism one benefits and the other is not affected.'], 2, 'Both are symbiotic relationships. Mutualism: <b>both benefit</b>. Commensalism: <b>one benefits, the other is not affected</b>.');
    W('s6-feed', 'Which line gives the right meaning and examples for herbivore, carnivore and omnivore?', ['Herbivore: eats only plants (rabbit, cow). Carnivore: eats other animals (lion, eagle). Omnivore: eats both (monkey, bear).', 'Herbivore: eats other animals (lion, eagle). Carnivore: eats only plants (rabbit, cow). Omnivore: eats both (monkey, bear).', 'Herbivore: eats both (monkey, bear). Carnivore: eats other animals (rabbit, cow). Omnivore: eats only plants (lion, eagle).'], 0, 'Herbivore: plants only. Carnivore: other animals. Omnivore: both.', 'Check the meaning first, then check that the example animals fit.');
    W('s6-eco', 'Which line gives the right meaning and examples for biotic and abiotic factors?', ['Biotic: the non-living things (sunlight, water). Abiotic: the living things (plants, animals).', 'Biotic: the living factors (plants, animals). Abiotic: the non-living things (sunlight, water).', 'Biotic and abiotic both mean living things (plants, water).'], 1, '<b>Biotic</b> factors are living. <b>Abiotic</b> factors are non-living.', 'Check the meaning first, then check the examples.');
    W('s6-feed', 'Which line gives the right meaning and example for consumer and producer?', ['Consumers make their own food (green plants). Producers have to find their food (all animals).', 'Consumers and producers both make their own food.', 'Consumers have to find their food (all animals). Producers make their own food (green plants).'], 2, 'A <b>producer</b> produces its own food. A <b>consumer</b> has to find and eat food.', 'Check the meaning first, then check the example.');
    W('s6-eco', 'Give two examples of biotic factors.', ['Water and soil', 'Animals and plants', 'Sunlight and temperature', 'Air and rocks'], 1, 'Biotic means living. <b>Animals</b> and <b>plants</b> are living. Humans are another example.', 'Biotic means living.');
    W('s6-eco', 'Explain why plants depend on abiotic factors.', ['Plants need water, soil, sunlight and air to survive.', 'Plants need to hunt other organisms to survive.', 'Plants do not depend on anything.'], 0, 'Water, soil, sunlight and air are all <b>non-living</b>, and a plant cannot live without them.', 'Think about what a plant needs in order to live, and which of those things are non-living.');
    const TK = (q, opts, a, why) => add('s6-interact', `A tick lives on a dog and feeds on its blood. ${q}`, opts, a, why, 'The question is about the relationship between the tick and the dog.', 'Ask: who gains something, and who is hurt?');
    TK('What type of relationship is this?', ['Mutualism', 'Commensalism', 'Parasitism', 'Predation'], 2, 'One organism benefits and the other is harmed. That is <b>parasitism</b>.');
    TK('Which organism benefits?', ['The tick', 'The dog', 'Both', 'Neither'], 0, 'The <b>tick</b> gets food from the blood.');
    TK('Which organism is harmed?', ['The tick', 'The dog', 'Both', 'Neither'], 1, 'The <b>dog</b> loses blood, so it is harmed.');
    W('s6-chem', 'Which list gives three signs that may indicate a chemical reaction?', ['Cutting, folding and breaking', 'Bubbles forming, a change in color, a change in smell', 'Melting, freezing and evaporating', 'A change in shape, a change in size, a change in position'], 1, 'Signs of a chemical reaction: <b>bubbles</b>, a change in <b>color</b>, a change in <b>smell</b>. Two more are a precipitate forming, and light and heat.', 'Cross out the lists that describe physical changes.');
    W('s6-chem', 'Why is burning wood a chemical change?', ['Because the wood only changes shape.', 'Because the wood gets smaller.', 'Because a new matter is formed.'], 2, 'After burning, the wood has become ash and gases. <b>New matter</b> is formed, so it is a chemical change.', 'A change is chemical when something new is made.');
    W('s6-chem', 'If 20 grams of reactants produce products in a closed system, what is the total mass of the products?', ['0 g, because the reactants are used up.', '20 g, because matter is neither created nor destroyed during a chemical reaction.', '40 g, because new matter is created.', '10 g, because half of the matter is lost.'], 1, 'Mass is conserved. The products have the same mass as the reactants: <b>20 g</b>.', 'Use the law of conservation of matter.');

    section('Question 7 — True or False', '✅');
    const T = (k, q, isTrue, why) => add(k, q, TF, isTrue ? 0 : 1, why, 'We must decide whether the sentence is true or false.', 'Check every detail in the sentence. If one detail is wrong, the whole sentence is false.');
    T('s6-eco', 'Sunlight is a biotic factor.', false, 'Sunlight is not alive, so it is <b>abiotic</b>.');
    T('s6-eco', 'Organisms interact with each other and their environment.', true, 'Living things affect one another and the place they live in.');
    T('s6-eco', 'Water is an abiotic factor.', true, 'Water is non-living, so it is abiotic.');
    T('s6-eco', 'All organisms in an ecosystem depend on their environment.', true, 'Every organism needs things from its environment, such as water, food and shelter.');
    T('s6-interact', 'Competition happens when resources are limited.', true, 'When there is not enough for everyone, organisms compete.');
    T('s6-interact', 'In parasitism, both organisms benefit.', false, 'In parasitism one benefits and the other is <b>harmed</b>. Both benefiting is mutualism.');
    T('s6-eco', 'Temperature is an abiotic factor.', true, 'Temperature is non-living, so it is abiotic.');
    T('s6-chem', 'Rusting is a chemical change.', true, 'Rust is a new substance, so rusting is a chemical change.');
    T('s6-chem', 'Melting ice produces a new substance.', false, 'Melted ice is still water. It is a physical change.');
    T('s6-chem', 'Color change may be evidence of a chemical reaction.', true, 'A new color can show that a new substance has formed.');
    T('s6-chem', 'Chemical reactions produce new substances.', true, 'This is what a chemical reaction is.');
    T('s6-chem', 'The total mass of reactants is equal to the total mass of products in a closed system.', true, 'This follows from the law of conservation of matter.');
    T('s6-energy', 'Exothermic reactions absorb energy.', false, 'Exothermic reactions <b>release</b> energy.');
    T('s6-energy', 'Endothermic processes absorb energy.', true, 'Endo means in: energy is absorbed.');
    T('s6-chem', 'Atoms disappear during chemical reactions.', false, 'Atoms are only rearranged. They do not disappear.');
    T('s6-chem', 'Matter can be destroyed during a chemical reaction.', false, 'Matter is neither created nor destroyed.');
    T('s6-chem', 'Matter can be created during a physical change.', false, 'Matter is not created in any change, physical or chemical.');
    T('s6-energy', 'Exothermic reactions are reactions that increase the temperature of the reaction and products.', true, 'They release heat, so the temperature goes up.');
    T('s6-energy', 'Photosynthesis is an example of an exothermic reaction.', false, 'Photosynthesis <b>absorbs</b> light energy, so it is endothermic.');
    T('s6-energy', 'Dissolving salts is considered only as an endothermic reaction.', false, 'Not always. Dissolving some salts absorbs heat and dissolving others releases heat.');
    T('s6-energy', 'During evaporation there is breaking of bonds, so it is an endothermic chemical change.', true, 'The worksheet marks this sentence <b>True</b>: breaking the bonds between particles needs energy to be absorbed, so evaporation is endothermic.');
    T('s6-energy', 'Forming of bonds releases heat, so it is exothermic.', true, 'Energy is given out when bonds form. Releasing heat is exothermic.');

    section('Question 8 — Match', '🔗');
    const M = (term, opts, a, why) => add('s6-interact', `Match the term with its meaning: <b>${term}</b>`, opts, a, why, 'We must find the meaning that matches the term.', 'Say the term, then read each meaning and ask: is this what the word means?');
    const MD = ['Two organisms need the same resource.', 'One organism hunts another.', 'A close relationship between different species.'];
    M('Predation', MD, 1, 'Predation is hunting: <b>one organism hunts another</b>.');
    M('Competition', MD, 0, 'Competition happens when <b>two organisms need the same resource</b>.');
    M('Symbiosis', MD, 2, 'Symbiosis is a <b>close relationship between different species</b>.');

    D[6].subjects.science = { id: 'science', title: 'Science', icon: '🔬', examTitle: 'First Semester Final Worksheet', lessons, exam, sections };
  })();
})();
