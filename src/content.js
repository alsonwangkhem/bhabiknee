// All learning content lives here. Each stage = bite-sized slides + a short quiz + a collectible photocard.
// Rule of thumb: at most 1–2 new terms per slide.
// Slide types: talk, knee, pain, abtest, flip, bars, pyramid, grid, split, memory, cycle, pipeline, versus, fat
// Facts come from the long formal report. Text starting with "Extra: " is background knowledge that is not in the PDF.

export const STAGES = [
  {
    id: 1,
    title: 'Meet the knee',
    tagline: 'The hinge that carries you everywhere',
    card: { cn: '膝关节', pinyin: 'xī guānjié', en: 'Knee joint', fact: 'Fat Tigers Can Swim Quickly: Femur, Tibia, Cartilage, Synovium, Quadriceps.' },
    slides: [
      { type: 'talk', title: 'Hi, I’m Mochi!', text: [
        'We have 10 short stages to go. Each one takes a few minutes, ends with a mini quiz, and wins you a photocard.',
        'By stage 10 you’ll understand the whole knee osteoarthritis report, and you’ll be able to explain it to anyone.',
      ] },
      { type: 'talk', title: 'The knee is a hinge', text: [
        'Your knee is where the thigh bone meets the shin bone. It bends like a door hinge.',
        'The bone ends are covered in cartilage: a smooth, rubbery coating, like the non-stick layer on a pan.',
      ] },
      { type: 'knee', mode: 'healthy', title: 'Tap each part of a healthy knee' },
      { type: 'memory', title: 'Memory trick: the 5 knee parts', sentence: 'Fat Tigers Can Swim Quickly', items: [
        ['F', 'Femur', 'thigh bone, on top'],
        ['T', 'Tibia', 'shin bone, underneath'],
        ['C', 'Cartilage', 'non-stick coating'],
        ['S', 'Synovium', 'lining that makes the joint oil'],
        ['Q', 'Quadriceps', 'thigh muscles, the shock absorbers'],
      ], tip: 'Picture a chubby tiger zooming through water, from top to bottom of the knee.' },
    ],
    quiz: [
      { q: 'What does cartilage do?', options: ['Connects muscle to bone', 'Lets the bone ends glide smoothly', 'Makes blood cells', 'Holds the kneecap on'], a: 1, why: 'Cartilage is the smooth, rubbery coating on the bone ends: the non-stick layer.' },
      { q: 'In “Fat Tigers Can Swim Quickly”, what does Q stand for?', options: ['Quick bone', 'Quadriceps', 'Quality of life', 'Quiz'], a: 1, why: 'Q = Quadriceps, the thigh muscles that absorb shock.' },
      { q: 'What does the synovium do?', options: ['Lines the joint and makes its lubricating fluid', 'It is the shin bone', 'It is a type of cartilage', 'It is a nerve'], a: 0, why: 'The synovium is the lining of the joint: the knee’s oil pump.' },
    ],
  },
  {
    id: 2,
    title: 'When the knee wears out',
    tagline: 'What osteoarthritis actually does',
    card: { cn: '骨关节炎', pinyin: 'gǔ guānjié yán', en: 'Osteoarthritis', fact: 'Cats Often Sit Snugly, Quietly: the 5 OA changes.' },
    slides: [
      { type: 'talk', title: 'Osteo + arthr + itis', text: [
        'Osteo = bone, arthr = joint, itis = inflammation.',
        'Osteoarthritis (OA) is when the whole knee joint slowly breaks down. It isn’t just one worn part: the whole system is struggling.',
      ] },
      { type: 'knee', mode: 'oa', title: 'Tap each change in an OA knee' },
      { type: 'memory', title: 'Memory trick: the 5 OA changes', sentence: 'Cats Often Sit Snugly, Quietly', items: [
        ['C', 'Cartilage wears thin', 'so the joint space narrows'],
        ['O', 'Osteophytes', 'bony spurs at the edges'],
        ['S', 'Sclerosis', 'the bone under the cartilage hardens'],
        ['S', 'Synovitis', 'the joint lining gets inflamed'],
        ['Q', 'Quadriceps weaken', 'less shock absorbing'],
      ], tip: 'An old cat sitting quietly by the fire, stiff knees and all.' },
      { type: 'cycle', title: 'The vicious cycle', steps: ['Knee hurts', 'Person moves less', 'Thigh muscles get weaker', 'More load lands on the joint', 'More damage and more pain'], note: 'Exercise breaks this loop. That’s a big reason it works.' },
      { type: 'talk', title: 'Plot twist: the X-ray lies (a bit)', text: [
        'Some people have scary X-rays and little pain. Others have mild X-rays and lots of pain.',
        'That’s because the nervous system can turn up its own pain volume. This is called sensitisation, like a smoke alarm set too sensitive.',
      ] },
      { type: 'talk', title: 'How common is it?', text: [
        'About 595 million people had OA in 2020, and the knee is the joint it hits most.',
        'In China, about 1 in 7 adults has painful knee OA.',
      ] },
    ],
    quiz: [
      { q: 'What is an osteophyte?', options: ['A bone spur at the edge of the joint', 'A type of painkiller', 'A thigh muscle', 'Joint fluid'], a: 0, why: 'Osteophytes are bony spurs: the body’s bad patch job.' },
      { q: 'Which part of the vicious cycle can exercise break?', options: ['Bones getting longer', 'Weak thigh muscles putting more load on the joint', 'The X-ray machine', 'None of it'], a: 1, why: 'Stronger muscles take load off the joint and break the loop.' },
      { q: 'Why can the X-ray look bad but the pain be mild?', options: ['X-rays are always wrong', 'Pain also depends on the nervous system (sensitisation), not just damage', 'The patient is lying', 'Cartilage regrows'], a: 1, why: 'Pain isn’t only about damage. The nervous system can turn the volume up or down.' },
    ],
  },
  {
    id: 3,
    title: 'The big question',
    tagline: 'Why rehab, and what exactly are we asking?',
    card: { cn: '康复', pinyin: 'kāngfù', en: 'Rehabilitation', fact: 'PICO = Who? What? Versus what? So what?' },
    slides: [
      { type: 'split', title: 'Three dead ends', intro: 'Why don’t doctors just fix it?', items: [
        ['1', 'No cure pill', 'There is no “disease-modifying drug”: nothing stops or reverses the damage.'],
        ['2', 'Painkillers only mask it', 'NSAIDs (ibuprofen-type drugs) dull the pain and have side effects.'],
        ['3', 'Surgery is a last resort', 'TKA means total knee replacement: a new metal-and-plastic joint. Big surgery.'],
      ] },
      { type: 'talk', title: 'So doctors start with rehab', text: [
        'Rehabilitation = everything except pills and surgery: exercise, weight loss, education, physio machines, braces, acupuncture and more.',
        'There are lots of options, and they aren’t equally good. That’s exactly your research question.',
      ] },
      { type: 'memory', title: 'PICO: turning one big question into four easy ones', sentence: 'Who? What? Versus what? So what?', items: [
        ['P', 'Population', 'Who? The people we want to help: adults with knee OA'],
        ['I', 'Intervention', 'What? The treatment we’re trying: rehab like exercise, weight loss and education'],
        ['C', 'Comparison', 'Versus what? What we compare it with: no treatment, a fake treatment, or a different treatment'],
        ['O', 'Outcomes', 'So what? How we know it helped: less pain, easier movement, a better life'],
      ], tip: '“What helps sore knees?” is a big, fuzzy question. PICO gently breaks it into four small, clear ones, so every study is asking the same thing. It works for any illness, not just knees.' },
      { type: 'memory', title: 'The 3 outcomes we judge', sentence: 'Pain, Fun, Life', items: [
        ['P', 'Pain', 'how much it hurts'],
        ['F', 'Function', 'what you can do: stairs, walking, standing up'],
        ['L', 'Quality of Life', 'how life feels overall'],
      ], tip: 'A good knee means less Pain, more Fun, a better Life.' },
    ],
    quiz: [
      { q: 'Why is rehab the first-line treatment?', options: ['It’s the most expensive', 'No cure pill, painkillers only mask pain, and surgery is a last resort', 'Doctors don’t like surgery', 'Patients prefer it'], a: 1, why: 'The three dead ends: no disease-modifying drug, NSAIDs only mask pain, TKA is major surgery.' },
      { q: 'In PICO, “Versus what?” is which letter?', options: ['P', 'I', 'C', 'O'], a: 2, why: 'C = Comparison: what the treatment is tested against.' },
      { q: 'Which is NOT one of the three outcomes (Pain, Fun, Life)?', options: ['Pain', 'Physical function', 'Quality of life', 'Cartilage thickness'], a: 3, why: 'You judge pain, physical function and quality of life, not X-ray changes.' },
    ],
  },
  {
    id: 4,
    title: 'How science tests things',
    tagline: 'Fair tests, fake treatments and super-studies',
    card: { cn: '随机对照试验', pinyin: 'suíjī duìzhào shìyàn', en: 'Randomised controlled trial', fact: 'Real Science Grows: RCT → Systematic review → Guideline.' },
    slides: [
      { type: 'abtest', title: 'The RCT: a fair test on real patients' },
      { type: 'talk', title: 'The fake treatment', text: [
        'A placebo or sham is a fake treatment: a sugar pill, needles that don’t go in, or a switched-off machine.',
        'It measures the “I’m being cared for, so I feel better” effect, so scientists can subtract it.',
      ] },
      { type: 'talk', title: 'The blindfold', text: [
        'Blinding means patients don’t know if they got the real or the fake treatment.',
        'The catch: you can’t blind exercise. People know they’re working out, and their expectations can nudge results.',
      ] },
      { type: 'pipeline', title: 'How evidence is built', layers: [
        ['RCTs', 'Single experiments: the raw data', 'one person’s review of a restaurant'],
        ['Systematic reviews', 'Find every trial and combine the numbers. Cochrane = the strictest reviewers.', 'reading all the reviews and averaging them'],
        ['Guidelines', 'Expert panels turn the reviews into “do this / don’t do this”.', 'a trusted friend telling you where to eat'],
      ] },
      { type: 'memory', title: 'Memory trick: the evidence layers', sentence: 'Real Science Grows', items: [
        ['R', 'RCTs', 'the experiments'],
        ['S', 'Systematic reviews', 'combine the experiments'],
        ['G', 'Guidelines', 'the final advice'],
      ], tip: 'Science grows from the bottom up. Each layer is only as strong as the one below.' },
      { type: 'memory', title: 'The 5 guideline groups', sentence: 'Only A Nice Elegant Cat', items: [
        ['O', 'OARSI', 'international OA experts'],
        ['A', 'ACR', 'USA (2019, updated 2026)'],
        ['N', 'NICE', 'UK, the strict one'],
        ['E', 'EULAR', 'Europe'],
        ['C', 'China', 'Chinese 2019 guideline'],
      ] },
      { type: 'talk', title: 'How sure are we? GRADE', text: [
        'Reviewers rate how confident they are in each result: high, moderate, low or very low.',
        'The rating drops when trials are small, unblinded or disagree. Low means “might change when better studies arrive”.',
      ] },
    ],
    quiz: [
      { q: 'Why are patients split into groups at random?', options: ['To save money', 'So both groups are alike, and any difference comes from the treatment', 'Because doctors can’t decide', 'It’s faster'], a: 1, why: 'Randomising spreads age, weight and motivation evenly, like shuffling cards before dealing two fair hands.' },
      { q: 'Why is exercise hard to test against a fake version?', options: ['Exercise is too cheap', 'People know they are exercising, so it can’t be blinded', 'Gyms don’t allow it', 'It’s too dangerous'], a: 1, why: 'You can’t fake exercise without people noticing.' },
      { q: '“Real Science Grows” stands for…', options: ['Rest, Sleep, Grow', 'RCT, Systematic review, Guideline', 'Rehab, Surgery, GRADE', 'Running, Swimming, Gym'], a: 1, why: 'Evidence builds from trials, to reviews, to guidelines.' },
      { q: 'Who decides the GRADE certainty rating?', options: ['Patients', 'The researchers writing the review, using fixed rules', 'Drug companies', 'Hospitals'], a: 1, why: 'Reviewers follow a set rulebook and downgrade for each problem.' },
    ],
  },
  {
    id: 5,
    title: 'What do “points” mean?',
    tagline: 'Turning pain into numbers',
    card: { cn: '疼痛', pinyin: 'téngtòng', en: 'Pain', fact: '13 points = 13 steps down on a 0–100 pain scale.' },
    slides: [
      { type: 'talk', title: 'Pain on a 0–100 scale', text: [
        'No machine can measure pain, so researchers ask patients. On a VAS line you mark your pain from 0 (none) to 100 (worst ever).',
        'Each step on that line is one “point”. Like a battery percentage, but for pain.',
      ] },
      { type: 'pain', title: 'Try it' },
      { type: 'talk', title: 'So what does “13 points less pain” mean?', text: [
        'After 12 weeks, the exercise group averages 42 and the no-exercise group averages 55.',
        '55 − 42 = 13. That’s all it means: on average, exercisers hurt 13 points less.',
      ] },
      { type: 'talk', title: 'Real vs noticeable: the MCID', text: [
        'MCID = the smallest change a patient actually notices. For pain it’s about 10–15 points.',
        '4 points is real in the data, but nobody feels it, like a cup of tea that’s one degree cooler. 13 points is right at the “yes, I notice” line.',
      ] },
      { type: 'memory', title: 'Memory trick: the measuring tools', sentence: 'Very Wise Kids Score Six', items: [
        ['V', 'VAS / NRS', '“rate your pain” 0–100 or 0–10'],
        ['W', 'WOMAC', 'the main knee questionnaire'],
        ['K', 'KOOS', 'bigger knee questionnaire'],
        ['S', 'SF-36 / EQ-5D', 'general quality of life'],
        ['S', 'Six-minute walk', 'how far you walk: really measured'],
      ] },
      { type: 'memory', title: 'Effect size in 3 numbers', sentence: '2 – 5 – 8: Small, Medium, Great', items: [
        ['0.2', 'Small', 'barely there'],
        ['0.5', 'Medium', 'clearly there'],
        ['0.8', 'Large', 'big deal'],
      ], tip: 'Effect size puts results from different scales into one common unit.' },
    ],
    quiz: [
      { q: 'Group A’s average pain is 60 and group B’s is 47. How many points better is B?', options: ['47', '13', '60', '107'], a: 1, why: '60 − 47 = 13 points.' },
      { q: 'A treatment lowers pain by 4 points out of 100. Is that a win for patients?', options: ['Yes, any drop is great', 'Probably not: it’s below the MCID, so patients won’t notice', 'It makes pain worse', 'Only if it’s expensive'], a: 1, why: 'The MCID for pain is about 10–15 points.' },
      { q: 'In “Very Wise Kids Score Six”, W is…', options: ['Weight', 'WOMAC, the main knee questionnaire', 'Walking', 'Water'], a: 1, why: 'W = WOMAC: 24 questions on pain, stiffness and function.' },
    ],
  },
  {
    id: 6,
    title: 'Exercise: the main character',
    tagline: 'The treatment with the strongest evidence',
    card: { cn: '运动疗法', pinyin: 'yùndòng liáofǎ', en: 'Exercise therapy', fact: '13, 13, high five: pain, function, quality of life.' },
    slides: [
      { type: 'talk', title: 'The biggest study in the report', text: [
        'The 2024 Cochrane review combined 139 trials with 12,468 people. That’s about as much evidence as medicine ever gets.',
      ] },
      { type: 'bars', title: 'Exercise vs no special treatment (points better, out of 100)', rows: [
        { label: 'Pain', value: 13 }, { label: 'Function', value: 13 }, { label: 'Quality of life', value: 5 },
      ], max: 20, note: 'Memory trick: “13, 13, high five.”' },
      { type: 'talk', title: 'Which exercise wins?', text: [
        'Surprise: the type barely matters. Strength training, walking, cycling, swimming and tai chi all worked about equally.',
        'The real rule: the best exercise is the one you keep doing.',
      ] },
      { type: 'talk', title: 'The mystery', text: [
        'Stronger muscles explain only about 2% of why exercise helps.',
        'The rest might come from a calmer nervous system, more confidence, or simply feeling cared for. Nobody fully knows yet.',
      ] },
      { type: 'versus', title: 'Surgery vs gym (Denmark, 100 people)', left: { name: 'Knee replacement', points: ['Bigger improvement after 1 year', 'More serious complications'] }, right: { name: 'Exercise + education only', points: ['Also improved a lot', 'Most didn’t need surgery that year'] }, verdict: 'Surgery vs gym, and the gym held up. This trial led to GLA:D, an exercise-and-education programme used in several countries.' },
    ],
    quiz: [
      { q: 'What does “13, 13, high five” help you remember?', options: ['Exercise gives about 13 points less pain, 13 better function and 5 better quality of life', 'Exercise 13 minutes a day', '13 trials', 'Five exercises'], a: 0, why: 'The Cochrane 2024 result, on 0–100 scales.' },
      { q: 'Which type of exercise is clearly best?', options: ['Only weight lifting', 'Only swimming', 'No clear winner: the one you stick with', 'Only running'], a: 2, why: 'Cochrane found no clear difference between types.' },
      { q: 'What did the Danish surgery trial show?', options: ['Exercise is useless', 'Surgery won, but the exercise group improved too and most didn’t need surgery that year', 'Everyone needed surgery', 'Surgery had no complications'], a: 1, why: '“Surgery vs gym, and the gym held up.”' },
    ],
  },
  {
    id: 7,
    title: 'Weight loss & the fat factor',
    tagline: 'Less load, less inflammation',
    card: { cn: '减重', pinyin: 'jiǎn zhòng', en: 'Weight loss', fact: 'Load & Leptin: fat hurts the knee two ways.' },
    slides: [
      { type: 'fat', title: 'Fat hurts the knee in two ways' },
      { type: 'talk', title: 'Way 1: load', text: [
        'The knee is a hinge carrying your weight, and every step multiplies the force on it.',
        'Extra: each kilo lost takes roughly 4 kilos of force off the knee with every step.',
      ] },
      { type: 'talk', title: 'Way 2: chemistry', text: [
        'Fat isn’t just stored energy. It releases inflammatory messengers called adipokines (leptin is one).',
        'They travel in the blood and keep low-grade inflammation simmering in the joint, which damages cartilage.',
        'Extra: that’s why overweight people also get more OA in their hands, which carry no body weight.',
      ] },
      { type: 'memory', title: 'Memory trick', sentence: 'Load & Leptin', items: [
        ['L', 'Load', 'more weight = more pressure on the hinge'],
        ['L', 'Leptin (adipokines)', 'chemicals from fat that inflame the joint'],
      ], tip: 'Two Ls, two ways fat hurts.' },
      { type: 'bars', title: 'IDEA trial: pain drop after 18 months', rows: [
        { label: 'Exercise only', value: 28 }, { label: 'Diet only', value: 27 }, { label: 'Diet + exercise', value: 45 },
      ], max: 50, unit: '%', note: '454 overweight people. Diet + exercise lost about 11% of body weight.' },
      { type: 'talk', title: 'More is better', text: [
        'The more weight lost, the better people felt: 10% was clearly helpful, 20% was even better.',
        'Memory trick: “10 is good, 20 is great.”',
      ] },
      { type: 'talk', title: 'The modern twist: weight-loss jabs', text: [
        'Semaglutide is a weekly weight-loss injection from the same family as Ozempic and Wegovy, called GLP-1 drugs.',
        'In the STEP 9 trial (407 people) it caused about 14% weight loss, and knee pain dropped much more than with a dummy jab. The 2026 US guideline now says doctors can consider it.',
      ] },
    ],
    quiz: [
      { q: '“Load & Leptin” means…', options: ['Fat adds pressure on the knee and releases inflammatory chemicals', 'Lift weights and eat less', 'Two types of exercise', 'Two painkillers'], a: 0, why: 'Mechanical load plus inflammatory adipokines like leptin.' },
      { q: 'In the IDEA trial, which group had the biggest pain drop?', options: ['Exercise only', 'Diet only', 'Diet + exercise', 'All the same'], a: 2, why: 'Diet + exercise cut pain by 45%.' },
      { q: 'How much weight loss is “great”?', options: ['1%', '20%', '0%', 'It doesn’t matter'], a: 1, why: '10 is good, 20 is great.' },
    ],
  },
  {
    id: 8,
    title: 'The support squad',
    tagline: 'Education, tai chi, pools and apps',
    card: { cn: '太极拳', pinyin: 'tàijíquán', en: 'Tai chi', fact: 'Every Wise Elder: Exercise, Weight loss, Education.' },
    slides: [
      { type: 'talk', title: 'Education: getting to know your knee', text: [
        'Education means teaching patients what OA is and how to manage it. On its own it barely changes pain.',
        'But many patients think exercise will “wear out” the knee, so they rest it, which makes it worse. Education fixes that belief and keeps them moving. Europe’s guideline ranks it number 1.',
      ] },
      { type: 'memory', title: 'The core three', sentence: 'Every Wise Elder', items: [
        ['E', 'Exercise', 'the main treatment'],
        ['W', 'Weight loss', 'if overweight'],
        ['E', 'Education', 'keeps the other two going'],
      ], tip: 'Every wise elder with knee OA does all three.' },
      { type: 'talk', title: 'Tai chi and Baduanjin', text: [
        'Slow, flowing Chinese exercises. In a 204-person trial, tai chi worked as well as physiotherapy, and mood improved more.',
        'But most studies are small, so the US guideline changed it from “strongly recommended” to “consider” in 2026.',
      ] },
      { type: 'split', title: 'Three more helpers', items: [
        ['1', 'Pool exercise', 'Water carries your weight. Good for knees too sore for land.'],
        ['2', 'Telehealth', 'Exercise coached by app or video call. Same exercise, different delivery.'],
        ['3', 'Walking stick', 'Takes weight off the bad knee if walking is hard.'],
      ] },
      { type: 'pyramid', title: 'Together these make the core' },
    ],
    quiz: [
      { q: 'Why is education a core treatment if it barely helps alone?', options: ['It’s cheap', 'It fixes false beliefs and keeps people exercising and losing weight', 'Doctors like talking', 'It reduces pain by 50%'], a: 1, why: 'Like a map: it doesn’t walk for you, but it keeps you on the right road.' },
      { q: '“Every Wise Elder” stands for…', options: ['Exercise, Weight loss, Education', 'Eat, Walk, Exercise', 'Elbow, Wrist, Elbow', 'Electro, Water, Exercise'], a: 0, why: 'The core three treatments.' },
      { q: 'Why did the US guideline downgrade tai chi?', options: ['It stopped working', 'Most studies are small, so certainty is low', 'It’s dangerous', 'It’s too popular'], a: 1, why: 'Lower certainty, not lower benefit.' },
    ],
  },
  {
    id: 9,
    title: 'Debated & the duds',
    tagline: 'Where experts argue, and what doesn’t work',
    card: { cn: '针灸', pinyin: 'zhēnjiǔ', en: 'Acupuncture', fact: 'Tired Unicorns Wobble: TENS, Ultrasound, Wedge insoles don’t work.' },
    slides: [
      { type: 'talk', title: 'Passive treatments', text: [
        'These are done to the patient, not by the patient. They feel like “real treatment”, but the evidence is mostly weak or mixed.',
      ] },
      { type: 'memory', title: 'The duds: tested and didn’t help', sentence: 'Tired Unicorns Wobble', items: [
        ['T', 'TENS', 'electric tingles through skin pads. Added nothing to exercise.'],
        ['U', 'Ultrasound therapy', 'sound waves to heat tissue. Too few good trials.'],
        ['W', 'Wedge insoles', 'tilted shoe inserts. No better than flat ones.'],
      ], tip: 'A sleepy unicorn wobbling around: it doesn’t get anywhere.' },
      { type: 'memory', title: 'The debated ones', sentence: 'All Bunnies Love Massages', items: [
        ['A', 'Acupuncture', 'trials disagree, and guidelines split'],
        ['B', 'Braces', 'evidence inconclusive'],
        ['L', 'Laser & shockwave', 'nice averages, messy studies'],
        ['M', 'Massage & manual therapy', 'no extra benefit on top of exercise'],
      ], tip: 'Mochi approves of this one.' },
      { type: 'versus', title: 'The acupuncture split', left: { name: 'China (480 people)', points: ['Real electroacupuncture helped more people than fake', '60% vs 47%'] }, right: { name: 'Australia (282 people)', points: ['Real acupuncture no better than fake', 'No difference'] }, verdict: 'Why? Fake needles are hard to fake convincingly, expectations differ between cultures, and the trials used different methods.' },
      { type: 'grid', title: 'Who says what' },
      { type: 'talk', title: 'Why do guidelines disagree?', text: [
        'When trials are small, unblinded or contradict each other, different expert panels read the same shaky evidence and reach different verdicts.',
        'For exercise, weight loss and education the evidence is solid, so everyone agrees.',
      ] },
    ],
    quiz: [
      { q: '“Tired Unicorns Wobble” lists the treatments that…', options: ['Work best', 'Don’t work: TENS, Ultrasound, Wedge insoles', 'Are debated', 'Need surgery'], a: 1, why: 'The duds.' },
      { q: 'A patient wants wedge insoles instead of exercise. What do you say?', options: ['Great idea', 'Wedge insoles were no better than flat ones; exercise is what works', 'Wear two pairs', 'Only on weekends'], a: 1, why: 'Wedge insoles flopped. Exercise is the core.' },
      { q: 'Which guideline says do NOT offer acupuncture?', options: ['China', 'NICE (UK)', 'ACR (USA)', 'All of them'], a: 1, why: 'NICE says no; ACR says consider; China says yes.' },
      { q: 'Why do all guidelines agree on exercise but not acupuncture?', options: ['Exercise evidence is solid; acupuncture trials conflict', 'Exercise is newer', 'Acupuncture is illegal', 'Random chance'], a: 0, why: 'Strong evidence brings agreement; shaky evidence brings different verdicts.' },
    ],
  },
  {
    id: 10,
    title: 'Final stage: the big answer',
    tagline: 'Put it all together and explain it',
    card: { cn: '膝关节置换', pinyin: 'xī guānjié zhìhuàn', en: 'Knee replacement', fact: 'Pink Queens Make Amazing Cupcakes: your 60-second explanation.' },
    slides: [
      { type: 'pyramid', title: 'The stepped-care pyramid', note: 'Everyone starts at the base. Add-ons for some. Surgery only if severe symptoms continue despite proper core treatment.' },
      { type: 'talk', title: 'Around surgery', text: [
        'Prehab means exercising before surgery: slightly less pain afterwards, but no shorter hospital stay.',
        'After a straightforward knee replacement, rehab at home works as well as at a clinic.',
      ] },
      { type: 'split', title: 'What’s still unclear', items: [
        ['1', 'Moderate gains', 'Often close to the MCID.'],
        ['2', 'Sticking with it', 'Benefits fade if people stop exercising.'],
        ['3', 'Study weaknesses', 'Exercise can’t be blinded; many trials are small or short.'],
        ['4', 'Different patient types', 'Weight-related, inflammatory and pain-sensitive OA are rarely studied separately.'],
      ] },
      { type: 'talk', title: 'The answer in one breath', text: [
        'Exercise of any type gives the strongest improvement in pain and function. Weight loss adds a boost for overweight patients. Education keeps both going. Quality of life improves too, but less. The rest is optional, debated, or doesn’t work.',
      ] },
      { type: 'memory', title: 'Explain it in 60 seconds', sentence: 'Pink Queens Make Amazing Cupcakes', items: [
        ['P', 'Problem', 'Knee OA is common, and there’s no cure pill.'],
        ['Q', 'Question', 'Which rehab works for pain, function and quality of life?'],
        ['M', 'Method', 'Guidelines, Cochrane reviews and big trials.'],
        ['A', 'Answer', 'Exercise + weight loss + education. The rest is weak or debated.'],
        ['C', 'Caveat', 'The gains are moderate and depend on sticking with it.'],
      ], tip: 'Say one sentence for each letter and you’ve explained the whole report.' },
    ],
    quiz: [
      { q: 'What sits at the base of the pyramid?', options: ['Surgery', 'Acupuncture and braces', 'Exercise, weight loss and education', 'TENS'], a: 2, why: 'Every Wise Elder: the core is for everyone.' },
      { q: 'Which outcome improves the least?', options: ['Pain', 'Physical function', 'Quality of life', 'All equally'], a: 2, why: 'Remember “13, 13, high five”: quality of life is the 5.' },
      { q: 'In “Pink Queens Make Amazing Cupcakes”, what is C?', options: ['Cartilage', 'Caveat: gains are moderate and depend on sticking with it', 'Cure', 'China'], a: 1, why: 'Always end with the caveat.' },
      { q: 'What is the biggest practical challenge with exercise?', options: ['It’s dangerous', 'Keeping people doing it long term', 'It’s expensive', 'It needs surgery first'], a: 1, why: 'Benefits fade when people stop.' },
    ],
  },
]

export const KNEE_PARTS = {
  healthy: [
    { id: 'femur', label: 'Femur', text: 'The thigh bone. Its rounded end sits in the knee.' },
    { id: 'tibia', label: 'Tibia', text: 'The shin bone. Its flat top is the floor of the knee.' },
    { id: 'cart', label: 'Cartilage', text: 'Thick, smooth coating on both bone ends so they glide.' },
    { id: 'space', label: 'Joint space', text: 'A healthy gap, filled by cartilage and fluid.' },
    { id: 'syn', label: 'Synovium', text: 'The joint lining. It makes slippery joint fluid.' },
    { id: 'quad', label: 'Quadriceps', text: 'Strong thigh muscles that absorb shock.' },
  ],
  oa: [
    { id: 'cart', label: 'Worn cartilage', text: 'Thin and patchy. Bone ends start to grind.' },
    { id: 'space', label: 'Narrow joint space', text: 'Less cartilage means the bones sit closer together. Doctors see this on X-ray.' },
    { id: 'osteo', label: 'Osteophytes', text: 'Bony spurs at the edges: the body’s bad patch job.' },
    { id: 'scl', label: 'Subchondral sclerosis', text: 'The bone just under the cartilage thickens and hardens under the extra stress.' },
    { id: 'syn', label: 'Synovitis', text: 'Inflamed, swollen joint lining: a source of pain.' },
    { id: 'quad', label: 'Weaker quadriceps', text: 'Weak muscles mean more load on the joint: a vicious cycle.' },
  ],
}

export const GRID = {
  cols: ['OARSI', 'ACR (US)', 'NICE (UK)', 'EULAR (EU)', 'China'],
  rows: [
    ['Exercise', ['Y', 'Y', 'Y', 'Y', 'Y']],
    ['Weight loss', ['Y', 'Y', 'Y', 'Y', 'Y']],
    ['Education', ['Y', 'Y', 'Y', 'Y', 'Y']],
    ['Brace', ['-', 'C', 'C', '-', '-']],
    ['Massage', ['-', 'C', 'C', '-', 'Y']],
    ['Acupuncture', ['-', 'C', 'N', '-', 'Y']],
    ['Wedge insoles', ['-', 'N', 'N', 'N', '-']],
    ['TENS', ['-', 'N', 'N', '-', '-']],
  ],
}
