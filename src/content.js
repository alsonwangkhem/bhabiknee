// All learning content lives here. Each stage = bite-sized slides + a short quiz + a collectible photocard.
// Rule of thumb: at most 1–2 new terms per slide.
// Slide types: talk, knee, pain, abtest, flip, bars, pyramid, grid, table, split, memory, abbr, cycle, pipeline, versus, fat
// Facts come from the long formal report (Bhabini_KneeOA_Rehab_Long_YW24005.pdf).
// In talk slides, text starting with "Extra: " is background knowledge that is not in the PDF,
// and text starting with "Relax: " is shown as "good to know, no need to memorize".
// abbr items: [short form, full form, what it means, true = memorize the full form].
// Tone: warm and encouraging, speaking to the player as "you", with everyday comparisons (no tech jargon).

export const STAGES = [
  {
    id: 1,
    title: 'Meet the knee',
    tagline: 'The little hinge that carries you everywhere',
    card: { cn: '膝关节', pinyin: 'xī guānjié', en: 'Knee joint', fact: 'Fat Tigers Can Swim Quickly: Femur, Tibia, Cartilage, Synovium, Quadriceps.' },
    slides: [
      { type: 'talk', title: 'Hi, I’m Mochi!', text: [
        'I’ll be keeping you company through 10 short stages. Each one only takes a few minutes, ends with a tiny quiz, and gives you a cute photocard to keep.',
        'There’s no rush and no pressure. Take it one stage at a time, and by stage 10 you’ll understand your whole knee osteoarthritis report well enough to explain it to anyone. You’ve got this!',
      ] },
      { type: 'talk', title: 'The knee is a hinge', text: [
        'Your knee is the place where your thigh bone meets your shin bone. It bends back and forth, a lot like the hinge on a door.',
        'The ends of those bones are covered in cartilage. Think of it as a smooth, slightly squishy coating, like the non-stick layer on a frying pan. It lets the bones glide past each other gently instead of rubbing.',
      ] },
      { type: 'knee', mode: 'healthy', title: 'Tap each part of a healthy knee to meet it' },
      { type: 'memory', title: 'A little trick to remember the 5 knee parts', sentence: 'Fat Tigers Can Swim Quickly', items: [
        ['F', 'Femur', 'your thigh bone, sitting on top'],
        ['T', 'Tibia', 'your shin bone, sitting underneath'],
        ['C', 'Cartilage', 'the smooth non-stick coating on the bone ends'],
        ['S', 'Synovium', 'the soft lining that makes the knee’s own oil'],
        ['Q', 'Quadriceps', 'your big thigh muscles, which soak up the bumps like shock absorbers'],
      ], tip: 'Picture a chubby tiger happily paddling through water. The letters go from the top of the knee to the bottom, so the picture walks you through the whole knee.' },
    ],
    quiz: [
      { q: 'What does cartilage do for your knee?', options: ['Connects muscle to bone', 'Lets the bone ends glide smoothly', 'Makes blood cells', 'Holds the kneecap on'], a: 1, why: 'Cartilage is the smooth, squishy coating on the ends of the bones, like the non-stick layer on a pan. It keeps the bones gliding instead of grinding.' },
      { q: 'In “Fat Tigers Can Swim Quickly”, what does the Q stand for?', options: ['Quick bone', 'Quadriceps', 'Quality of life', 'Quiz'], a: 1, why: 'Q is for Quadriceps, your big thigh muscles. They soak up the shock every time you take a step.' },
      { q: 'What does the synovium do?', options: ['Lines the joint and makes its lubricating fluid', 'It is the shin bone', 'It is a type of cartilage', 'It is a nerve'], a: 0, why: 'The synovium is the soft lining inside the joint. It makes the slippery fluid that keeps your knee moving easily, a bit like the knee’s own oil.' },
    ],
  },
  {
    id: 2,
    title: 'When the knee wears out',
    tagline: 'What osteoarthritis really does to a knee',
    card: { cn: '骨关节炎', pinyin: 'gǔ guānjié yán', en: 'Osteoarthritis', fact: 'Cats Often Sit Snugly, Quietly: the 5 OA changes.' },
    slides: [
      { type: 'talk', title: 'Breaking down the big word', text: [
        '“Osteoarthritis” looks scary, but it’s just three small pieces glued together: osteo means bone, arthr means joint, and itis means inflammation (swelling and irritation).',
        'Osteoarthritis, or OA for short, is the most common joint disease. Doctors now see it as a disease of the whole joint: it isn’t just one part that breaks. All the parts of the knee are struggling together.',
      ] },
      { type: 'knee', mode: 'oa', title: 'Tap each change you can find in a knee with OA' },
      { type: 'memory', title: 'A little trick to remember the 5 OA changes', sentence: 'Cats Often Sit Snugly, Quietly', items: [
        ['C', 'Cartilage wears thin', 'so the gap between the bones gets smaller'],
        ['O', 'Osteophytes', 'little bony bumps (spurs) that grow at the edges'],
        ['S', 'Sclerosis', 'the bone just under the cartilage (subchondral bone) remodels and turns hard'],
        ['S', 'Synovitis', 'the joint’s lining gets swollen and irritated'],
        ['Q', 'Quadriceps weaken', 'the thigh muscles get weaker, so they absorb less shock'],
      ], tip: 'Imagine an old cat curled up quietly by the fire, with stiff, achy knees. That sleepy cat holds all five changes.' },
      { type: 'cycle', title: 'The vicious cycle', steps: ['The knee hurts', 'So the person moves less', 'So the thigh muscles get weaker', 'So more weight lands on the joint', 'So there’s more damage and more pain'], note: 'The good news: exercise can break this circle. Moving gently keeps the muscles strong, and that’s a big reason exercise helps so much.' },
      { type: 'talk', title: 'A surprise: the X-ray doesn’t tell the whole story', text: [
        'Doctors grade OA on X-rays (the “radiographic grade”), but that grade matches pain poorly. Some people with scary X-rays feel little pain, and some with mild X-rays feel a lot.',
        'That’s because pain comes from more than damage: inflammation, weak muscles, obesity, and sensitisation, where the nerves turn the “pain volume” up. It can happen in the knee’s own nerves (peripheral) or in the spinal cord and brain (central). It’s like a smoke alarm set so sensitive it goes off when you’re just making toast.',
        'This is also why exercise and weight loss can ease pain even though they don’t change how the joint looks on an X-ray.',
      ] },
      { type: 'talk', title: 'How common is it?', text: [
        'Very common. About 595 million people, 7.6% of everyone in the world, had OA in 2020. The knee is the joint it affects most, and knee OA cases are expected to rise by about 75% by 2050 as people live longer and obesity increases.',
        'In China, a meta-analysis of 21 studies found that 14.6% of adults have symptomatic (painful) knee OA. That’s roughly 1 in 7.',
      ] },
    ],
    quiz: [
      { q: 'What is an osteophyte?', options: ['A bone spur at the edge of the joint', 'A type of painkiller', 'A thigh muscle', 'Joint fluid'], a: 0, why: 'Osteophytes are little bony bumps at the edges of the joint. It’s the body trying to patch things up, but doing a clumsy job of it.' },
      { q: 'Which part of the vicious cycle can exercise break?', options: ['Bones getting longer', 'Weak thigh muscles putting more load on the joint', 'The X-ray machine', 'None of it'], a: 1, why: 'Exercise makes the thigh muscles stronger, so they carry more of the load and the joint carries less. That breaks the circle.' },
      { q: 'Why can an X-ray look bad while the pain is only mild?', options: ['X-rays are always wrong', 'Pain also depends on the nervous system (sensitisation), not just damage', 'The patient is lying', 'Cartilage regrows'], a: 1, why: 'Pain isn’t only about how damaged the knee looks. Inflammation, weak muscles, obesity and sensitisation all play a part, so the radiographic grade matches pain poorly.' },
      { q: 'About how many adults in China have symptomatic knee OA?', options: ['About 1 in 50', 'About 1 in 7 (14.6%)', 'About half', 'Almost everyone over 40'], a: 1, why: 'A meta-analysis of 21 studies found a pooled prevalence of 14.6%, roughly 1 in 7 adults.' },
    ],
  },
  {
    id: 3,
    title: 'The big question',
    tagline: 'Why rehab comes first, and what exactly your research asks',
    card: { cn: '康复', pinyin: 'kāngfù', en: 'Rehabilitation', fact: 'PICO = Who? What? Versus what? So what?' },
    slides: [
      { type: 'split', title: 'Three dead ends', intro: 'You might wonder: why don’t doctors just fix the knee? Here are the three reasons it isn’t that simple.', items: [
        ['1', 'There’s no cure pill', 'There is no “disease-modifying drug” for OA yet. No medicine can stop the damage or undo it.'],
        ['2', 'Drugs mostly give short-term relief', 'NSAIDs (non-steroidal anti-inflammatory drugs, like ibuprofen) and injections into the joint (intra-articular injections) mainly help for a short while, and they have side effects.'],
        ['3', 'Surgery is for the end stage', 'TKA (total knee arthroplasty) means replacing the joint with a new metal-and-plastic one. It works well for end-stage OA, but it’s costly and has surgical risks.'],
      ] },
      { type: 'talk', title: 'So doctors start with rehab', text: [
        'That’s why every major guideline says non-surgical rehabilitation should be the first-line care, meaning the first thing to try. Rehab is everything that isn’t pills or surgery: exercise, losing weight, learning about the condition, physio machines, braces, acupuncture and more.',
        'There are lots of choices, with very different amounts of evidence behind them. So your research question asks:',
        '“How effective are different rehabilitation approaches in improving pain, physical function, and quality of life in patients with knee osteoarthritis?”',
      ] },
      { type: 'memory', title: 'PICO: turning one big question into four easy ones', sentence: 'Who? What? Versus what? So what?', items: [
        ['P', 'Population', 'Who? The people we want to help: adults with knee OA'],
        ['I', 'Intervention', 'What? The treatment we’re trying: non-pharmacological (non-drug) rehab approaches'],
        ['C', 'Comparison', 'Versus what? What we compare it with: usual care, a sham or placebo, or another approach'],
        ['O', 'Outcomes', 'So what? How we know it helped: pain, physical function and quality of life'],
      ], tip: '“What helps sore knees?” is a big, fuzzy question. PICO gently breaks it into four small, clear ones, so every study is asking the same thing. It works for any illness, not just knees.' },
      { type: 'memory', title: 'The 3 things we check to see if a treatment helped', sentence: 'Pain, Fun, Life', items: [
        ['P', 'Pain', 'how much the knee hurts'],
        ['F', 'Function', 'what you can do: climbing stairs, walking, getting up from a chair'],
        ['L', 'Quality of Life (QoL)', 'how life feels overall, day to day'],
      ], tip: 'A happier knee means less Pain, more Fun, and a better Life.' },
      { type: 'abbr', title: 'Short forms so far', items: [
        ['OA', 'Osteoarthritis', 'wear of the whole joint', true],
        ['NSAIDs', 'Non-Steroidal Anti-Inflammatory Drugs', 'painkillers like ibuprofen', true],
        ['TKA', 'Total Knee Arthroplasty', 'total knee replacement surgery', true],
        ['PICO', 'Population, Intervention, Comparison, Outcomes', 'how to shape a research question', true],
        ['QoL', 'Quality of Life', 'how life feels overall', true],
      ] },
    ],
    quiz: [
      { q: 'Why do doctors try rehab first?', options: ['It’s the most expensive', 'No cure pill, painkillers only mask pain, and surgery is a last resort', 'Doctors don’t like surgery', 'Patients prefer it'], a: 1, why: 'Remember the three dead ends: no disease-modifying drug, drugs mostly give short-term relief with side effects, and TKA is costly and risky. So every major guideline makes rehab first-line care.' },
      { q: 'In PICO, which letter is “Versus what?”', options: ['P', 'I', 'C', 'O'], a: 2, why: 'C is for Comparison: usual care, a sham or placebo, or another approach. It tells us whether the treatment truly made a difference.' },
      { q: 'Which one is NOT one of the three outcomes in your research question?', options: ['Pain', 'Physical function', 'Quality of life', 'Cartilage thickness'], a: 3, why: 'Your research looks at how people actually feel and live: pain, physical function and quality of life. How thick the cartilage looks isn’t one of them.' },
      { q: 'What does TKA stand for?', options: ['Total Knee Arthroplasty', 'Tibia Knee Alignment', 'Therapeutic Knee Activity', 'Total Knee Ache'], a: 0, why: 'TKA = Total Knee Arthroplasty, the surgery that replaces the knee joint.' },
    ],
  },
  {
    id: 4,
    title: 'How science tests things',
    tagline: 'How scientists find out, fairly, whether a treatment really works',
    card: { cn: '随机对照试验', pinyin: 'suíjī duìzhào shìyàn', en: 'Randomised controlled trial', fact: 'Real Science Grows: RCT → Systematic review → Guideline.' },
    slides: [
      { type: 'talk', title: 'How do we know a treatment works?', text: [
        'In stage 3 you saw that there are lots of rehab treatments, and your research asks which ones really help. But how does anyone actually find that out?',
        'Imagine a woman with knee OA tries a new treatment, and a month later her knee feels better. Did the treatment work? Maybe. But maybe she just had a good month, or the pain would have eased by itself, or she felt better simply because she hoped she would.',
        'One person getting better can’t tell us much. We need a fair test. In this stage, we’ll build one together, one step at a time.',
      ] },
      { type: 'talk', title: 'The fair test has a name: the RCT', text: [
        'Scientists call this fair test an RCT, which stands for Randomised Controlled Trial. Each word tells you one thing it does:',
        'Randomised: people are put into groups by chance, like flipping a coin. Controlled: there’s a comparison group, called the control group, that doesn’t get the treatment. Trial: it’s a test.',
        'Let’s go through each part and see why it matters.',
      ] },
      { type: 'abtest', title: 'Step 1 and 2: random groups and a control group' },
      { type: 'talk', title: 'Step 3: give the control group something too', text: [
        'There’s still a problem. The control group knows they got nothing, and people often feel a bit better simply from being looked after.',
        'So the control group often gets a placebo (or “sham”): a pretend treatment that looks real, like a sugar pill, needles that don’t go into the skin, or a switched-off machine. Sometimes they get an “attention control” instead: the same time and attention, without the active treatment. Or they just carry on with their usual care.',
        'If the real treatment group still does better than a placebo or attention control, the difference must come from the treatment itself.',
      ] },
      { type: 'talk', title: 'Step 4: the blindfold', text: [
        'A fake treatment only works if people can’t tell it’s fake. So the patients (and ideally the therapists too) aren’t told who got what. This is called “blinding”, like wearing a blindfold. That way, their hopes can’t change the results.',
        'Remember this for later: rehab trials can’t blind participants or therapists. People always know when they’re exercising, and most results are reported by the patients themselves, so expectations might make results look a little better.',
      ] },
      { type: 'split', title: 'The recipe for a fair test', intro: 'Put all four steps together and you have a good RCT:', items: [
        ['1', 'Random groups', 'People are split by chance, so both groups start out alike.'],
        ['2', 'A control group', 'One group doesn’t get the treatment, so we have something to compare with.'],
        ['3', 'Placebo or attention control', 'The control group gets the same “being cared for” feeling, minus the real treatment.'],
        ['4', 'Blinding', 'People don’t know which group they’re in, so their hopes can’t sway the results.'],
      ] },
      { type: 'talk', title: 'But one trial isn’t enough', text: [
        'Even a well-run RCT is only one test. It might be small, or by bad luck it might have an unusual mix of people. Two trials on the same treatment can even give different answers. (You’ll see this happen with acupuncture in stage 9.)',
        'So to get a trustworthy answer, scientists look at all the trials together.',
      ] },
      { type: 'talk', title: 'Systematic reviews: putting all the trials together', text: [
        'A systematic review searches for every trial on a question, following strict rules. When it also combines their numbers with statistics, that’s a meta-analysis.',
        'Cochrane is a group famous for very strict systematic reviews. You’ll see “Cochrane review” a lot in your report.',
        'Relax: you’ll also meet a few special kinds. A network meta-analysis (NMA) compares many treatments at once, even ones never tested head-to-head. An individual participant data (IPD) analysis pools each person’s own data instead of each trial’s averages. An umbrella review is a review of reviews.',
      ] },
      { type: 'talk', title: 'Guidelines: turning evidence into advice', text: [
        'Doctors are busy, so they can’t read every review. A guideline is written by a group of experts who read the reviews and turn them into simple advice: “do this” or “don’t do this”.',
        'They also say how strongly: a strong recommendation means “do this for almost everyone”, and a conditional one means “worth considering, depending on the patient”. You’ll see “for”, “against”, “strong” and “conditional” a lot.',
      ] },
      { type: 'pipeline', title: 'How evidence is built, layer by layer', layers: [
        ['RCTs', 'Single fair tests. Each one gives the results from one group of patients.', 'one person’s review of a restaurant'],
        ['Systematic reviews & meta-analyses', 'Find every trial on a question and combine all the numbers.', 'reading all the reviews and averaging them'],
        ['Guidelines', 'Expert groups turn the reviews into advice, strong or conditional.', 'a trusted friend telling you where to eat'],
      ] },
      { type: 'memory', title: 'A little trick to remember the evidence layers', sentence: 'Real Science Grows', items: [
        ['R', 'RCTs', 'the single fair tests'],
        ['S', 'Systematic reviews', 'gather and combine all the tests'],
        ['G', 'Guidelines', 'the final advice for doctors'],
      ], tip: 'Science grows from the bottom up, like a plant from its roots. Each layer can only be as strong as the one underneath it.' },
      { type: 'memory', title: 'The guideline groups in your report', sentence: 'Only A Nice Elegant Cat', items: [
        ['O', 'OARSI (2019)', 'Osteoarthritis Research Society International'],
        ['A', 'ACR (2019, updated 2026)', 'American College of Rheumatology, USA'],
        ['N', 'NICE (2022, NG226)', 'National Institute for Health and Care Excellence, UK'],
        ['E', 'EULAR (2023)', 'European Alliance of Associations for Rheumatology'],
        ['C', 'China (2019)', 'the Chinese OA guideline (Chinese Medical Association)'],
      ], tip: 'Remember the short forms, the countries and the years. You don’t need the full names word for word.' },
      { type: 'talk', title: 'One last question: how sure are we?', text: [
        'Since each layer is only as strong as the one below it, reviewers also rate how confident they are in each result. They use a system called GRADE, with four levels: high, moderate, low or very low.',
        'Remember the recipe? When trials are small, weren’t blinded, or disagree with each other, the rating goes down. “Low” simply means “this might change once better studies come along”. It doesn’t mean the treatment is bad.',
        'Relax: GRADE stands for Grading of Recommendations, Assessment, Development and Evaluation.',
      ] },
      { type: 'abbr', title: 'Short forms in this stage', items: [
        ['RCT', 'Randomised Controlled Trial', 'the fair test', true],
        ['NMA', 'Network Meta-Analysis', 'compares many treatments at once', true],
        ['IPD', 'Individual Participant Data', 'pooling each person’s own data', false],
        ['GRADE', 'Grading of Recommendations, Assessment, Development and Evaluation', 'how sure we are: high, moderate, low or very low', false],
      ] },
    ],
    quiz: [
      { q: 'What does RCT stand for?', options: ['Randomised Controlled Trial', 'Really Careful Test', 'Rehab Care Treatment', 'Random Clinical Therapy'], a: 0, why: 'Randomised (groups chosen by chance), Controlled (there’s a comparison group), Trial (a test).' },
      { q: 'Why are patients put into groups at random?', options: ['To save money', 'So both groups are alike, and any difference comes from the treatment', 'Because doctors can’t decide', 'It’s faster'], a: 1, why: 'Picking at random spreads things like age, weight and motivation evenly between the groups, like shuffling cards before dealing two fair hands. So if one group does better, it’s because of the treatment.' },
      { q: 'Why is exercise hard to test against a fake version?', options: ['Exercise is too cheap', 'People know they are exercising, so it can’t be blinded', 'Gyms don’t allow it', 'It’s too dangerous'], a: 1, why: 'You can’t pretend to exercise without people noticing! Rehab trials can’t blind participants or therapists, so expectations may nudge the results.' },
      { q: 'What does a network meta-analysis (NMA) do?', options: ['Tests one treatment on one patient', 'Compares many treatments at once, even ones never tested head-to-head', 'Writes the guideline', 'Measures pain'], a: 1, why: 'An NMA links many trials together into a “network”, so it can rank lots of treatments against each other.' },
      { q: 'A guideline gives a “conditional” recommendation. What does that mean?', options: ['Never do it', 'Do it for everyone', 'Worth considering, depending on the patient', 'It’s illegal'], a: 2, why: 'Strong = do this for almost everyone. Conditional = worth considering, depending on the patient and the situation.' },
      { q: '“Real Science Grows” stands for…', options: ['Rest, Sleep, Grow', 'RCT, Systematic review, Guideline', 'Rehab, Surgery, GRADE', 'Running, Swimming, Gym'], a: 1, why: 'Evidence grows in layers: single trials at the bottom, then reviews that combine them, then the guidelines that give the final advice.' },
    ],
  },
  {
    id: 5,
    title: 'What do “points” mean?',
    tagline: 'How a trial measures whether people got better',
    card: { cn: '疼痛', pinyin: 'téngtòng', en: 'Pain', fact: '13 points = 13 steps down on a 0–100 pain scale.' },
    slides: [
      { type: 'talk', title: 'Measuring something you can’t see', text: [
        'In stage 4 you built a fair test. At the end, we need to check which group feels better. But how do you measure pain?',
        'No machine can, so researchers simply ask. On a VAS (Visual Analogue Scale), patients mark their pain on a 100 mm line, from 0 (no pain) to 100 (the worst pain imaginable). On an NRS (Numeric Rating Scale), they just pick a number from 0 to 10.',
        'Each step is one “point”, a bit like your phone’s battery percentage, but for pain. On these 0–100 scales, lower is better.',
      ] },
      { type: 'talk', title: 'Comparing the two groups', text: [
        'Now let’s use it. After 12 weeks, the group who exercised gives their pain an average of 42. The group who didn’t gives theirs an average of 55.',
        '55 − 42 = 13. That’s all “13 points less pain” means! On average, the people who exercised hurt 13 points less.',
      ] },
      { type: 'pain', title: 'Try it' },
      { type: 'talk', title: 'But can people actually feel it?', text: [
        'A difference can be real in the numbers but too small for anyone to notice. The line where people start to notice is the MCID (minimal clinically important difference). For pain, it’s often around 10 to 15 points out of 100.',
        'So a result can be “statistically significant” (very unlikely to be chance) and still fall below the MCID. A 4-point drop is real, but nobody would notice it, like a cup of tea that’s one degree cooler.',
        'A 13-point drop is close to the line: meaningful, but not dramatic.',
      ] },
      { type: 'talk', title: 'Pain isn’t the only thing we measure', text: [
        'Remember “Pain, Fun, Life” from stage 3? Trials check all three, and each needs its own tool.',
        'Most tools are questionnaires that patients fill in themselves (patient-reported). Others are physical tests that someone actually watches (objective performance).',
      ] },
      { type: 'memory', title: 'A little trick to remember the measuring tools', sentence: 'Very Wise Kids Score Six', items: [
        ['V', 'VAS / NRS', 'pain only: a 0–100 mm line, or a 0–10 number'],
        ['W', 'WOMAC', 'the most widely used: 24 questions on pain (5), stiffness (2) and function (17)'],
        ['K', 'KOOS', 'bigger: 5 parts (pain, symptoms, daily activities, sport, knee QoL). It contains WOMAC.'],
        ['S', 'SF-36 / SF-12, EQ-5D', 'general physical and mental health. EQ-5D also feeds cost-effectiveness (QALYs).'],
        ['S', 'Six-minute walk (+ friends)', 'performance tests: also timed up-and-go, 30-second chair stand, stair climb. OARSI’s recommended set.'],
      ], tip: 'WOMAC trick: 5 + 2 + 17 = 24, in the order pain, stiffness, function.' },
      { type: 'talk', title: 'A new problem: different rulers', text: [
        'All these tools use different scales: 0 to 100, 0 to 10, metres walked. So how can a meta-analysis combine trials that used different tools?',
        'It’s like comparing a height in centimetres with one in inches. First, you need to turn them into the same unit.',
      ] },
      { type: 'memory', title: 'The answer: SMD (an effect size)', sentence: '2 – 5 – 8: Small, Medium, Great', items: [
        ['0.2', 'Small', 'there, but only just'],
        ['0.5', 'Moderate (medium)', 'clearly there'],
        ['0.8', 'Large', 'a really big difference'],
      ], tip: 'The standardised mean difference (SMD) turns results from different scales into one shared unit, so they can be pooled. You’ll also see “Hedges g” in your report: it’s a type of SMD, read with the same 2–5–8 rule.' },
      { type: 'abbr', title: 'Short forms in this stage', items: [
        ['VAS', 'Visual Analogue Scale', 'a 0–100 mm pain line', true],
        ['NRS', 'Numeric Rating Scale', 'pain from 0 to 10', true],
        ['MCID', 'Minimal Clinically Important Difference', 'the smallest change patients notice', true],
        ['SMD', 'Standardised Mean Difference', 'an effect size: 0.2 small, 0.5 moderate, 0.8 large', true],
        ['WOMAC', 'Western Ontario and McMaster Universities OA Index', 'the main knee OA questionnaire', false],
        ['KOOS', 'Knee injury and Osteoarthritis Outcome Score', 'a bigger knee questionnaire', false],
        ['SF-36 / EQ-5D', 'Short Form-36 Health Survey / EuroQol 5-Dimension', 'general quality of life', false],
        ['QALY', 'Quality-Adjusted Life Year', 'used to judge value for money', false],
      ] },
      { type: 'talk', title: 'You can read results now!', text: [
        'So when your report says “exercise reduced pain by 13 points”, you know exactly what that means: it’s the difference between two groups in a fair test, on a 0–100 scale, and it’s close to what people can feel.',
        'In the next stage, we’ll use all of this to look at the star of your report: exercise.',
      ] },
    ],
    quiz: [
      { q: 'Group A’s average pain is 60 and group B’s is 47. How many points better is group B?', options: ['47', '13', '60', '107'], a: 1, why: 'Just subtract: 60 − 47 = 13 points. Lower is better on these scales.' },
      { q: 'A result is statistically significant but below the MCID. What does that mean?', options: ['It’s a huge improvement', 'It’s probably real, but too small for patients to notice', 'It’s definitely chance', 'It makes pain worse'], a: 1, why: 'Statistically significant means probably not chance. Below the MCID means patients likely won’t feel it.' },
      { q: 'How many questions does the WOMAC have?', options: ['10', '24', '36', '100'], a: 1, why: '24 items: pain (5), stiffness (2) and physical function (17).' },
      { q: 'Why do reviews use the SMD?', options: ['To make results look bigger', 'To combine results measured on different scales', 'Because patients like it', 'To replace the MCID'], a: 1, why: 'Different trials use different tools. The SMD turns them into one shared unit: 0.2 small, 0.5 moderate, 0.8 large.' },
    ],
  },
  {
    id: 6,
    title: 'Exercise: the main character',
    tagline: 'The treatment with the strongest proof behind it',
    card: { cn: '运动疗法', pinyin: 'yùndòng liáofǎ', en: 'Exercise therapy', fact: '13, 13, high five: pain, function, quality of life.' },
    slides: [
      { type: 'talk', title: 'Time to use your new tools', text: [
        'You now know how a fair test works, how trials are combined, and what “points” mean. That’s everything you need for the main result of your report.',
        'Let’s start with the treatment that every guideline agrees on: therapeutic exercise.',
      ] },
      { type: 'talk', title: 'The biggest study in your report', text: [
        'In 2024, an updated Cochrane review pooled 139 RCTs with 12,468 people. That’s about as much evidence as medicine ever gets.',
        'Here’s what it found right after treatment, comparing exercise with no treatment or usual care.',
      ] },
      { type: 'bars', title: 'Exercise vs no treatment or usual care (points better, out of 100)', rows: [
        { label: 'Pain', value: 13.1 }, { label: 'Function', value: 12.5 }, { label: 'Quality of life', value: 5.4 },
      ], max: 20, note: 'Remember it as “13, 13, high five.” Certainty: low for pain, moderate for function.' },
      { type: 'talk', title: 'What do these numbers mean?', text: [
        'Against an attention control or placebo, the gains were smaller (pain 8.7, function 11.3). And adding exercise on top of another treatment still helped (pain 10.4, function 9.7).',
        'Using stage 5: 13 points is close to the MCID, and the Cochrane authors warned that most results fell below the usual MCID cut-offs. So patients should expect meaningful, but not dramatic, relief.',
      ] },
      { type: 'talk', title: 'Which exercise is best? The experts disagree', text: [
        'The Cochrane review found no difference between exercise types.',
        'But a network meta-analysis (103 RCTs, 9,134 people) that compared types directly ranked aerobic and mind-body exercise (like tai chi) best for pain, mind-body best for function, and aerobic best for physical performance, with large effect sizes (about 0.8 to 1.1). Effects on QoL were small (0.2 to 0.4), and mixed programmes that do a bit of everything came out least effective.',
        'In practice, the best programme is the one the patient enjoys and keeps doing.',
      ] },
      { type: 'talk', title: 'The mystery: why does it work?', text: [
        'You’d think exercise helps because it makes the muscles stronger, breaking the vicious cycle from stage 2. But an IPD analysis from the OA Trial Bank found that stronger knee extensors (the quadriceps) explained only about 2% of the effect on pain. About 98% is unexplained.',
        'Possible reasons: less pain sensitisation (remember the smoke alarm?), better self-efficacy (confidence in your own body) and mood, and contextual (placebo) effects.',
      ] },
      { type: 'talk', title: 'The big test: exercise vs surgery', text: [
        'Could exercise-based care hold its own against a knee replacement? A Danish RCT tested this in 100 people who were eligible for TKA.',
        'One group had TKA followed by 12 weeks of non-surgical care. The other had only the non-surgical programme: neuromuscular exercise, education, dietary advice, insoles and painkillers.',
      ] },
      { type: 'versus', title: 'Surgery vs non-surgical care (Denmark, 100 people)', left: { name: 'TKA + 12 weeks of non-surgical care', points: ['Bigger improvement on the KOOS at 12 months', 'More serious adverse events'] }, right: { name: 'Non-surgical programme only', points: ['Also improved a lot', 'Most didn’t have surgery within the year'] }, verdict: 'Surgery helped more, but exercise-based care did well and can delay surgery. This trial underpins GLA:D, an education-and-exercise programme now used in several countries.' },
      { type: 'talk', title: 'Why exercise is the main character', text: [
        'Lots of evidence, every guideline agrees, and it can even delay surgery. That’s why exercise sits at the heart of your report.',
        'There’s one catch: it only helps while people keep doing it. In the next stages you’ll meet the treatments that help exercise work even better.',
        'Relax: GLA:D stands for Good Life with osteoArthritis in Denmark.',
      ] },
    ],
    quiz: [
      { q: 'What does “13, 13, high five” help you remember?', options: ['Exercise gives about 13 points less pain, 13 better function and 5 better quality of life', 'Exercise 13 minutes a day', '13 trials', 'Five exercises'], a: 0, why: 'The 2024 Cochrane result on 0–100 scales: pain 13.1, function 12.5, QoL 5.4.' },
      { q: 'Compared with an attention control or placebo, the benefit of exercise was…', options: ['Bigger', 'Smaller (pain 8.7, function 11.3)', 'Exactly the same', 'Zero'], a: 1, why: 'When the control group also gets attention or a placebo, some of the “being cared for” effect is cancelled out, so the gain looks smaller.' },
      { q: 'Which exercise types did the network meta-analysis rank highest for pain?', options: ['Aerobic and mind-body', 'Mixed programmes', 'Only stretching', 'None, all were equal'], a: 0, why: 'The NMA favoured aerobic and mind-body exercise, while the Cochrane review found no difference between types. In practice: the one the patient sticks with.' },
      { q: 'What did the Danish surgery trial show?', options: ['Exercise is useless', 'Surgery won, but the non-surgical group improved too and most didn’t need surgery that year', 'Everyone needed surgery', 'Surgery had no complications'], a: 1, why: 'TKA improved KOOS more but had more serious adverse events, and most of the non-surgical group avoided surgery within the year.' },
    ],
  },
  {
    id: 7,
    title: 'Weight loss & the fat factor',
    tagline: 'Less weight on the knee, less swelling inside it',
    card: { cn: '减重', pinyin: 'jiǎn zhòng', en: 'Weight loss', fact: 'Load & Leptin: fat hurts the knee two ways.' },
    slides: [
      { type: 'talk', title: 'Exercise’s best friend', text: [
        'Exercise is the main character of your report. Its best friend, for people who are overweight, is weight loss. Together with education, they make the three core treatments.',
        'But first, why does weight matter so much to a knee? Obesity hurts the knee in two different ways.',
      ] },
      { type: 'fat', title: 'Extra weight hurts the knee in two ways' },
      { type: 'talk', title: 'Way 1: load (weight pressing down)', text: [
        'Your knee is a hinge that carries your body’s weight, and every step adds even more force. More weight means more mechanical load on the cartilage.',
        'Extra: each kilo lost takes roughly 4 kilos of force off the knee with every step.',
      ] },
      { type: 'talk', title: 'Way 2: chemistry (signals from fat)', text: [
        'The second way is sneakier. Body fat sends out tiny messengers called adipokines (leptin is one of them) that cause inflammation.',
        'They keep a low-grade inflammation simmering inside the joint, like a pot left on a low flame, which wears down the cartilage over time.',
        'Extra: this is why people with obesity also get more OA in their hands, which carry no body weight.',
      ] },
      { type: 'memory', title: 'A little trick to remember the two ways', sentence: 'Load & Leptin', items: [
        ['L', 'Load', 'more weight means more pressure on the hinge'],
        ['L', 'Leptin (adipokines)', 'chemicals from fat that cause low-grade inflammation'],
      ], tip: 'Two Ls for the two ways extra weight hurts the knee.' },
      { type: 'talk', title: 'So does losing weight actually help?', text: [
        'It makes sense in theory, but remember stage 4: we need a fair test to be sure.',
        'The IDEA trial followed 454 adults with overweight or obesity for 18 months. It compared diet alone, exercise alone, and intensive diet plus exercise together.',
      ] },
      { type: 'bars', title: 'IDEA trial: how much WOMAC pain dropped', rows: [
        { label: 'Diet alone or exercise alone', value: 27.5, shown: '27–28%' }, { label: 'Diet + exercise', value: 45 },
      ], max: 50, unit: '%', note: 'Diet + exercise gave 11.4% weight loss. Function improved more too: 42% vs 24–29%. The two friends work best as a team.' },
      { type: 'talk', title: 'More is better (dose–response)', text: [
        'A follow-up analysis showed a clear dose–response: the more weight lost, the more benefit. People who lost 10–19.9% of their body weight did much better than those who lost less, and those who lost 20% or more had about 25% less pain than the 10% group.',
        'NICE says losing 10% is likely to be better than 5%. Easy way to remember it: “10 is good, 20 is great.”',
      ] },
      { type: 'talk', title: 'Something new: weight-loss injections', text: [
        'Losing that much weight is hard. So what if a medicine could help? Semaglutide is a once-weekly injection from the GLP-1 receptor agonist family (the same family as Ozempic and Wegovy).',
        'In the STEP 9 trial (407 people with obesity and knee OA, 68 weeks, everyone also got diet and activity advice), semaglutide gave 13.7% weight loss vs 3.2% with placebo. WOMAC pain fell by 41.7 vs 27.5 points.',
        'So the ACR 2026 update now conditionally recommends GLP-1 drugs for weight loss in knee OA with obesity.',
      ] },
      { type: 'abbr', title: 'Short forms in this stage', items: [
        ['GLP-1', 'Glucagon-Like Peptide-1', 'a gut hormone; semaglutide copies it', true],
        ['IDEA', 'Intensive Diet and Exercise for Arthritis', 'the 454-person diet + exercise trial', false],
        ['STEP 9', 'Semaglutide Treatment Effect in People with obesity, trial 9', 'the semaglutide knee OA trial', false],
      ] },
    ],
    quiz: [
      { q: 'What does “Load & Leptin” mean?', options: ['Fat adds pressure on the knee and releases inflammatory chemicals', 'Lift weights and eat less', 'Two types of exercise', 'Two painkillers'], a: 0, why: 'Obesity increases mechanical load (pressure) and adds low-grade inflammation through adipokines like leptin.' },
      { q: 'In the IDEA trial, which group’s pain dropped the most?', options: ['Exercise only', 'Diet only', 'Diet + exercise', 'All the same'], a: 2, why: 'Diet + exercise cut WOMAC pain by 45%, vs 27–28% for either one alone.' },
      { q: 'What does NICE say about how much weight to lose?', options: ['5% is plenty', '10% is likely better than 5%', 'Weight doesn’t matter', 'Only surgery helps'], a: 1, why: 'There’s a dose–response: 10 is good, 20 is great. A practical goal is at least 5–10%.' },
      { q: 'What did STEP 9 test?', options: ['A knee brace', 'Semaglutide, a GLP-1 drug, for weight loss', 'Tai chi', 'Acupuncture'], a: 1, why: 'Semaglutide gave 13.7% weight loss vs 3.2% with placebo, and a bigger drop in WOMAC pain.' },
    ],
  },
  {
    id: 8,
    title: 'The support squad',
    tagline: 'The helpers that keep people going',
    card: { cn: '太极拳', pinyin: 'tàijíquán', en: 'Tai chi', fact: 'Every Wise Elder: Exercise, Weight loss, Education.' },
    slides: [
      { type: 'talk', title: 'The hardest part: keeping going', text: [
        'You’ve met the two big treatments: exercise and weight loss. Both work, but only if people keep doing them, week after week. And that’s hard.',
        'This stage is about the helpers that make it easier. The most important one is the third core treatment: education.',
      ] },
      { type: 'talk', title: 'Education: getting to know your knee', text: [
        'On its own, education does little: a Cochrane review of 29 trials (6,753 people) found at most small benefits compared with usual care, of doubtful clinical importance, and none compared with attention control or exercise.',
        'So why is it core in every guideline? Because it corrects harmful beliefs (like “exercise will wear out my knee”, which feeds the vicious cycle from stage 2), sets realistic expectations, and helps people stick with it long term (adherence).',
        'EULAR ranks it as the top priority, and recommends behaviour-change techniques and booster (top-up) sessions to keep people exercising.',
      ] },
      { type: 'memory', title: 'The core three', sentence: 'Every Wise Elder', items: [
        ['E', 'Exercise', 'the main treatment'],
        ['W', 'Weight loss', 'for people who are overweight'],
        ['E', 'Education', 'helps people keep doing the other two'],
      ], tip: 'Every wise elder with knee OA does all three, and they work best together.' },
      { type: 'talk', title: 'Making exercise easier to do', text: [
        'Not everyone finds ordinary exercise easy. Some knees are too sore, some people can’t get to a clinic, and some prefer something gentle.',
        'So the exercise can be done in different ways: tai chi, in a pool, or online. These are still the core exercise treatment, just delivered differently.',
      ] },
      { type: 'talk', title: 'Tai chi and other Chinese exercises', text: [
        'In an RCT of 204 people, 12 weeks of tai chi worked as well as standard physiotherapy for WOMAC pain, and improved depression and SF-36 physical health even more.',
        'A 2026 network meta-analysis (20 RCTs, 1,457 people) compared four traditional Chinese exercises. But there were no significant differences between them, most trials were small, and 13 of the 20 came from China.',
        'Because of this low certainty, the ACR downgraded tai chi from strong (2019) to conditional (2026). They’re still low-cost, familiar in China and suitable for older adults.',
      ] },
      { type: 'memory', title: 'The 4 Chinese exercises compared', sentence: 'Tea, Buns, Wontons, Yum', items: [
        ['T', 'Tai chi', 'ranked best for VAS pain and SF-36 physical health'],
        ['B', 'Baduanjin', 'ranked best for WOMAC function and stiffness'],
        ['W', 'Wuqinxi', 'also compared'],
        ['Y', 'Yijinjing', 'also compared'],
      ], tip: 'A cosy Chinese breakfast. Remember: Tai chi for pain, Baduanjin for function. But none was significantly better than the others.' },
      { type: 'split', title: 'Three more helpers', items: [
        ['1', 'Aquatic (pool) exercise', 'A Cochrane review (13 trials): small, short-term gains of about 5 points for pain and disability and 7 for QoL (moderate certainty). Good for people who can’t manage exercise on land.'],
        ['2', 'Digital / telehealth exercise', 'Exercise coached by app or video. A 2024 meta-analysis (20 RCTs): small-to-moderate gains (Hedges g about 0.4 for pain, 0.5 for function, 0.25 for QoL). EULAR: choose by availability and preference. Great where physio is hard to reach.'],
        ['3', 'Canes and walking aids', 'Recommended for people whose walking is limited, based mainly on biomechanics and expert agreement.'],
      ] },
      { type: 'pyramid', title: 'Where everything fits' },
    ],
    quiz: [
      { q: 'Why is education a core treatment if it barely helps on its own?', options: ['It’s cheap', 'It fixes false beliefs and keeps people exercising and losing weight', 'Doctors like talking', 'It reduces pain by 50%'], a: 1, why: 'Education is like a map: it doesn’t walk for you, but it keeps you on the right road. It corrects beliefs, sets expectations and supports adherence.' },
      { q: 'What does “Every Wise Elder” stand for?', options: ['Exercise, Weight loss, Education', 'Eat, Walk, Exercise', 'Elbow, Wrist, Elbow', 'Electro, Water, Exercise'], a: 0, why: 'The core three treatments, recommended by every guideline.' },
      { q: 'In the Chinese exercise NMA, which ranked best for WOMAC function?', options: ['Tai chi', 'Baduanjin', 'Wuqinxi', 'Yijinjing'], a: 1, why: 'Tea, Buns, Wontons, Yum: Tai chi for pain, Baduanjin for function. But the differences weren’t significant.' },
      { q: 'Why did the ACR lower its rating for tai chi?', options: ['It stopped working', 'Most studies are small, so certainty is low', 'It’s dangerous', 'It’s too popular'], a: 1, why: 'It isn’t that tai chi helps less. There just aren’t enough big, high-quality studies yet to be really sure.' },
    ],
  },
  {
    id: 9,
    title: 'Debated & the duds',
    tagline: 'Where experts disagree, and what doesn’t seem to work',
    card: { cn: '针灸', pinyin: 'zhēnjiǔ', en: 'Acupuncture', fact: 'Tired Unicorns Wobble: TENS, Ultrasound, Wedge insoles don’t work.' },
    slides: [
      { type: 'talk', title: 'The rest of the menu', text: [
        'So far you’ve met the treatments with strong evidence. But remember the long list from stage 3? Physio machines, braces, acupuncture and more. What about those?',
        'Most of them are passive treatments: they’re done to you, rather than things you do yourself. They can feel like “proper treatment”, but the evidence is mostly low-certainty or conflicting.',
        'When put through fair tests, they fall into two groups: the duds (tested and didn’t help) and the debated ones (the evidence disagrees).',
      ] },
      { type: 'memory', title: 'The duds: not recommended', sentence: 'Tired Unicorns Wobble', items: [
        ['T', 'TENS', 'electric tingles through skin pads. Reviews were inconclusive, and an RCT of 224 people found it added nothing to education + exercise.'],
        ['U', 'Ultrasound therapy', 'sound waves. Only 5 small, low-quality trials, and the effect on function is uncertain.'],
        ['W', 'Lateral wedge insoles', 'tilted shoe inserts. No better than neutral (flat) insoles at 12 months.'],
      ], tip: 'A sleepy unicorn wobbling in circles: lots of effort, going nowhere. NICE recommends against all electrotherapy, and the ACR against TENS.' },
      { type: 'memory', title: 'The ones experts argue about', sentence: 'All Bunnies Love Massages', items: [
        ['A', 'Acupuncture', 'the trials disagree, and so do the guidelines'],
        ['B', 'Braces', 'evidence inconclusive. ACR: conditional for. NICE: only if the knee is unstable.'],
        ['L', 'Laser & shockwave', 'reviews look positive, but the studies vary hugely'],
        ['M', 'Massage & manual therapy', 'no clear benefit beyond exercise. NICE: only alongside exercise.'],
      ], tip: 'Mochi definitely approves of this one.' },
      { type: 'talk', title: 'Laser and shockwave: why nice averages aren’t enough', text: [
        'For low-level laser therapy, a meta-analysis of 22 placebo-controlled trials found about 19 mm less pain on the VAS. For extracorporeal shockwave therapy, an umbrella review also found improvements vs sham.',
        'But the trials disagreed with each other a lot. This is called heterogeneity, measured by I². For laser, I² was 95%, which is very high. When studies point in such different directions, the average isn’t trustworthy.',
        'So because of trial quality and inconsistency, these positive results haven’t changed the major guidelines.',
      ] },
      { type: 'talk', title: 'A closer look: the acupuncture argument', text: [
        'Acupuncture shows the sharpest disagreement. In stage 4 you learned that two trials can give different answers. Here’s a real case.',
      ] },
      { type: 'versus', title: 'China vs Australia: two trials, two answers', left: { name: 'China (480 people)', points: ['Intensive electroacupuncture gave more responders than sham at 8 weeks', '60.3% vs 47.3%'] }, right: { name: 'Australia (282 people)', points: ['Needle and laser acupuncture were no better than sham', 'No difference'] }, verdict: 'An IPD meta-analysis of chronic pain trials says acupuncture beats sham, but only by a modest margin. Part of the conflict may be that a convincing sham is hard to design (the blindfold problem again), and that patients in different countries expect different things.' },
      { type: 'grid', title: 'What each guideline says' },
      { type: 'talk', title: 'Why do guidelines disagree?', text: [
        'When trials are small, can’t be blinded, or contradict each other, the evidence is low-certainty, and different expert groups can read it differently. The ACR even changed its mind between 2019 and 2026: tai chi went down, and massage went up.',
        'But for exercise, weight loss and education the evidence is strong and clear, so everyone agrees.',
      ] },
      { type: 'abbr', title: 'Short forms in this stage', items: [
        ['TENS', 'Transcutaneous Electrical Nerve Stimulation', 'electric tingles through skin pads', true],
        ['I²', 'I-squared (heterogeneity)', 'how much studies disagree: higher = more', true],
        ['LLLT', 'Low-Level Laser Therapy', 'the “laser” treatment', false],
        ['ESWT', 'Extracorporeal Shockwave Therapy', 'the “shockwave” treatment', false],
      ] },
    ],
    quiz: [
      { q: '“Tired Unicorns Wobble” lists the treatments that…', options: ['Work best', 'Aren’t recommended: TENS, Ultrasound, Wedge insoles', 'Are debated', 'Need surgery'], a: 1, why: 'These are the duds: TENS, therapeutic ultrasound and lateral wedge insoles.' },
      { q: 'What does I² = 95% tell you?', options: ['The studies agree', 'The studies disagree a lot (high heterogeneity)', '95% of patients improved', 'The treatment is 95% effective'], a: 1, why: 'I² measures heterogeneity. 95% means the trials point in very different directions, so the average can’t be trusted much.' },
      { q: 'Which guideline says NOT to offer acupuncture?', options: ['China', 'NICE (UK)', 'ACR (USA)', 'All of them'], a: 1, why: 'NICE says don’t offer it, the ACR conditionally recommends it, and the Chinese guideline supports it.' },
      { q: 'Why do all the guidelines agree on exercise but not on acupuncture?', options: ['Exercise evidence is solid; acupuncture trials conflict', 'Exercise is newer', 'Acupuncture is illegal', 'Random chance'], a: 0, why: 'Strong, clear evidence brings agreement. Shaky, conflicting evidence leads to different verdicts.' },
    ],
  },
  {
    id: 10,
    title: 'Final stage: the big answer',
    tagline: 'Put it all together and explain it your way',
    card: { cn: '膝关节置换', pinyin: 'xī guānjié zhìhuàn', en: 'Knee replacement', fact: 'Pink Queens Make Amazing Cupcakes: your 60-second explanation.' },
    slides: [
      { type: 'talk', title: 'Putting everything in order', text: [
        'You’ve now met every treatment in your report. So how should a doctor use them?',
        'Your report suggests a stepped approach: everyone starts with the core, extras are added only if needed, and surgery comes last. It looks like a pyramid.',
      ] },
      { type: 'pyramid', title: 'The stepped-care pyramid', note: 'Step 1 for everyone, step 2 for some, step 3 only if severe symptoms continue despite a proper try of the core.' },
      { type: 'talk', title: 'For those who reach the top: around surgery', text: [
        'Even with a knee replacement, rehab still matters. A 2025 meta-analysis (21 RCTs, 2,150 people) found that prehabilitation (exercise before surgery) cut pain afterwards by about 1–1.4 points on a 10-point VAS, for up to six months. But it didn’t shorten the hospital stay, and had little effect on knee function.',
        'After an uncomplicated TKA, rehab at home works about as well as at a clinic or in hospital, so it’s a good first choice for patients with enough support at home.',
      ] },
      { type: 'table', title: 'Your summary table (Table 3)', intro: 'Every approach, from strongest evidence to weakest:', cols: ['Approach', 'Pain & function', 'QoL', 'Certainty', 'Verdict'], rows: [
        ['Exercise', 'Moderate', 'Small', 'Low–moderate', 'Core'],
        ['Weight loss (if overweight)', 'Moderate, dose-dependent', 'Small–moderate', 'Moderate', 'Core'],
        ['Education', 'Small alone', 'Unclear', 'Low–moderate', 'Core, with exercise'],
        ['Aquatic exercise', 'Small', 'Small', 'Moderate', 'Useful alternative'],
        ['Tai chi / Baduanjin', 'Moderate', 'Small', 'Low–very low', 'Useful option'],
        ['Digital / telehealth', 'Small–moderate', 'Small', 'Low–moderate', 'Useful delivery mode'],
        ['Acupuncture', 'Conflicting', 'Unclear', 'Moderate, conflicting', 'Contested'],
        ['Braces, taping', 'Inconclusive', 'Unclear', 'Very low–moderate', 'Selected patients'],
        ['Laser, shockwave', 'Possible benefit', 'Unclear', 'Low, heterogeneous', 'Contested'],
        ['Manual therapy, massage', 'No added benefit', 'Unclear', 'Low', 'Adjunct only'],
        ['TENS, ultrasound', 'None / uncertain', '–', 'Low', 'Not recommended'],
        ['Lateral wedge insoles', 'None', 'None', 'Moderate', 'Not recommended'],
      ], note: 'No need to memorize every cell. Remember the pattern: the core three on top, useful options next, contested in the middle, not recommended at the bottom.' },
      { type: 'talk', title: 'How your own report was made', text: [
        'Your report is a structured narrative review (focused, non-systematic), not a formal systematic review. It searched PubMed, the Cochrane Library and guideline websites in December 2026, for English-language papers from 2009 to 2026.',
        'Effect sizes and GRADE ratings were reported as each source gave them, and sources were trusted in a set order of priority:',
      ] },
      { type: 'memory', title: 'Your sources, in order of priority', sentence: 'Good Cats Obey Rules', items: [
        ['G', 'Guidelines', 'current clinical practice guidelines first'],
        ['C', 'Cochrane reviews', 'the strictest systematic reviews'],
        ['O', 'Other reviews', 'other systematic reviews and network meta-analyses'],
        ['R', 'RCTs', 'large or influential trials, where reviews were missing or disagreed'],
      ], tip: 'Good cats obey rules, and good reviews follow the strongest evidence first.' },
      { type: 'split', title: 'Being honest: limits and open questions', intro: 'Every good report is honest about what it can’t answer. Future research should focus on long-term adherence, better trials of promising extras, and matching treatments to patient subgroups.', items: [
        ['1', 'Gains are modest', 'Real and consistent, but often close to the MCID.'],
        ['2', 'Sticking with it', 'Benefits fade when supervised programmes end. Booster sessions help but are under-studied.'],
        ['3', 'Weak spots in the trials', 'No blinding, mostly patient-reported outcomes, short follow-up (often 12 weeks or less). EULAR found most reviews were low or critically low quality on AMSTAR-2 (a checklist for judging reviews; no need to memorize the full name).'],
        ['4', 'Different kinds of patients', 'Obesity-related, inflammatory and pain-sensitisation OA are rarely studied separately. QoL is measured least, so it’s the least certain.'],
        ['5', 'Limits of your own review', 'Not systematic: no registered protocol, three sources, English only, one reviewer, and effect sizes taken from published reviews rather than re-analysed. Drugs and surgery were outside its scope.'],
      ] },
      { type: 'talk', title: 'The whole answer in one breath', text: [
        'Exercise of any type has the strongest, most consistent evidence for improving pain and function. For people who are overweight, weight loss adds a dose-dependent boost. Education is the essential foundation, though small on its own. Quality of life improves less, and less certainly. Most passive treatments are low-certainty or conflicting, and TENS, ultrasound and wedge insoles aren’t recommended.',
        'Look how far you’ve come. That’s your whole research, in your own words!',
      ] },
      { type: 'memory', title: 'Explain it in 60 seconds', sentence: 'Pink Queens Make Amazing Cupcakes', items: [
        ['P', 'Problem', 'Knee OA is very common, and there’s no disease-modifying drug.'],
        ['Q', 'Question', 'Which rehab approaches improve pain, function and quality of life?'],
        ['M', 'Method', 'A structured narrative review of guidelines, Cochrane and other reviews, and big RCTs (2009–2026).'],
        ['A', 'Answer', 'Education + exercise + weight loss. The rest is weak, debated or not recommended.'],
        ['C', 'Caveat (the small print)', 'The gains are modest, and they depend on sticking with it.'],
      ], tip: 'Say one sentence for each letter, and you’ve explained your whole report. Picture pink queens sharing cupcakes while you tell them about it!' },
    ],
    quiz: [
      { q: 'What sits at the bottom of the pyramid?', options: ['Surgery', 'Acupuncture and braces', 'Exercise, weight loss and education', 'TENS'], a: 2, why: 'Every Wise Elder! The core three are for everyone.' },
      { q: 'What kind of review is your report?', options: ['A formal systematic review with a registered protocol', 'A structured narrative (non-systematic) review', 'A single RCT', 'A clinical guideline'], a: 1, why: 'It’s a focused, non-systematic review: no registered protocol, one reviewer, limited sources and English only.' },
      { q: 'In “Good Cats Obey Rules”, which source type comes first?', options: ['RCTs', 'Other reviews', 'Guidelines', 'Cochrane reviews'], a: 2, why: 'Guidelines first, then Cochrane reviews, then other reviews and NMAs, then large RCTs.' },
      { q: 'Which outcome improves the least, and is the least certain?', options: ['Pain', 'Physical function', 'Quality of life', 'All equally'], a: 2, why: 'Remember “13, 13, high five”: QoL is the 5, and it’s measured less often, so it’s the least certain.' },
      { q: 'What is the biggest practical challenge with exercise?', options: ['It’s dangerous', 'Keeping people doing it long term', 'It’s expensive', 'It needs surgery first'], a: 1, why: 'Benefits fade when supervised programmes end, so adherence is the main priority.' },
    ],
  },
]

export const KNEE_PARTS = {
  healthy: [
    { id: 'femur', label: 'Femur', text: 'Your thigh bone. Its rounded end sits on top of the knee.' },
    { id: 'tibia', label: 'Tibia', text: 'Your shin bone. Its flat top is like the floor of the knee.' },
    { id: 'cart', label: 'Cartilage', text: 'A thick, smooth coating on both bone ends, so they glide gently past each other.' },
    { id: 'space', label: 'Joint space', text: 'A healthy little gap between the bones, filled with cartilage and fluid.' },
    { id: 'syn', label: 'Synovium', text: 'The soft lining of the joint. It makes the slippery fluid that keeps the knee moving smoothly.' },
    { id: 'quad', label: 'Quadriceps', text: 'Your strong thigh muscles. They soak up the shock every time you step.' },
  ],
  oa: [
    { id: 'cart', label: 'Worn cartilage', text: 'The coating has become thin and patchy, so the bone ends start to rub and grind.' },
    { id: 'space', label: 'Narrow joint space', text: 'With less cartilage, the bones sit closer together. Doctors can see this gap shrink on an X-ray.' },
    { id: 'osteo', label: 'Osteophytes', text: 'Little bony bumps at the edges. It’s the body trying to patch things up, but doing a clumsy job.' },
    { id: 'scl', label: 'Subchondral sclerosis', text: 'The bone just under the cartilage remodels, getting thicker and harder from all the extra stress.' },
    { id: 'syn', label: 'Synovitis', text: 'The joint lining becomes inflamed and swollen, and that can cause pain.' },
    { id: 'quad', label: 'Weaker quadriceps', text: 'Weaker thigh muscles mean more weight lands on the joint, which feeds the vicious cycle.' },
  ],
}

// Table 2 of the report (ACR = its 2026 update). Y = for, C = conditional / only in some cases, N = against, - = not addressed.
export const GRID = {
  cols: ['OARSI', 'ACR (US)', 'NICE (UK)', 'EULAR (EU)', 'China'],
  rows: [
    ['Exercise', ['Y', 'Y', 'Y', 'Y', 'Y']],
    ['Weight loss', ['Y', 'Y', 'Y', 'Y', 'Y']],
    ['Education', ['Y', 'Y', 'Y', 'Y', 'Y']],
    ['Tai chi', ['Y', 'C', '-', 'Y', '-']],
    ['Walking aid', ['-', 'Y', 'C', 'Y', '-']],
    ['Brace', ['-', 'C', 'C', '-', '-']],
    ['Massage', ['-', 'C', 'C', '-', 'Y']],
    ['Acupuncture', ['-', 'C', 'N', '-', 'Y']],
    ['Wedge insoles', ['-', 'N', 'N', 'N', '-']],
    ['TENS', ['-', 'N', 'N', '-', '-']],
  ],
}
