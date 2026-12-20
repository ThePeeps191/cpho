// The study plan. Weeks run Monday to Sunday. Sessions inside a week can be done on any day, in any order
// (except that marking a paper follows the paper).
// `extra` is optional work for a week with spare time.
// Step: [minutes, text]. Links: {m1} lesson, {m1-7} problem, {L3} long problem, {paper:cap2019:mc}, {paper:cap2017:q1-10}, {real:e2} real questions by topic, {drill:topics:count}, {page:mistakes}.
const LOG = [5, 'Log what you missed and why in {page:mistakes}.'];
const DUE = [10, 'Redo what is due in {page:mistakes}. Nothing due? Skip it.'];
const learn = (warm, read, probs, rmin = 20, pmin = 25) => [
  [10, `Warm up without notes: ${warm}.`],
  [rmin, `${read} Try the five checks first. Four or more right means you can skim the reading.`],
  [pmin, probs], LOG];

module.exports = [
  { id: 'w0', start: '2026-12-14', title: 'Set up and get a baseline', goal: 'Find out what you already have. A low score here is normal and useful.',
    sessions: [
      { id: '0a', title: 'Register, then sit the 2019 multiple choice', min: 90, steps: [
        [5, 'Ask your physics teacher to register you. The steps are in {page:guide}.'],
        [5, 'Email capexam@physics.ubc.ca with "password" in the subject line: official solutions to papers before 2024 are locked, and you\'ll want them for long problems.'],
        [75, 'Take {paper:cap2019:mc}. 25 questions, 75 minutes, no notes. Answer every one.'],
        [5, 'Don\'t look anything up yet. Circle the ones you guessed.']] },
      { id: '0b', title: 'Mark it and sort the misses', min: 60, steps: [
        [20, 'First rework the questions you guessed, without a clock. Then press "I\'m finished" on {paper:cap2019:mc}, and it marks itself.'],
        [25, 'For each miss, read its note under Review, then close it and write out your own solution. In {page:mistakes}, blanks are already labelled; pick a reason for each wrong answer.'],
        [15, 'Read {s3} so you know how the exam is scored, and try {s3-1}.']] },
      { id: '0c', title: 'Motion and forces at contest level', min: 60, steps: [
        [25, 'Do the checks in {m1} and {m2}, then read only the parts you needed.'],
        [30, 'Problems {m1-8}, {m2-6} and {m2-7}.'], LOG] }],
    extra: '{m1-7}, the {real:m2}, and a long-answer baseline: one problem from {paper:cap2019:long}, untimed. Long answers are 60% of the score. Mark it when UBC sends the password, or photograph it and ask Claude to mark it.' },

  { id: 'w1', start: '2026-12-21', title: 'Rotation', goal: 'Torque, moments of inertia, rolling and angular momentum. A small share of the multiple choice, a bigger one of the long problems.',
    sessions: [
      { id: '1a', title: 'Torque and moment of inertia', min: 60, steps: learn('{m1-6}', 'Lessons {r1} and {r2}.', 'Problems {r1-6} and {r2-6}.', 25, 20) },
      { id: '1b', title: 'Rolling and angular momentum', min: 60, steps: learn('{r1-7}', 'Lessons {r3} and {r4}.', 'Problems {r3-7} and {r4-6}.', 25, 20) },
      { id: '1c', title: 'Oscillations, and a rotation check', min: 65, steps: [
        [15, 'Lesson {m4}: checks first, then read what you needed.'],
        [10, 'Problem {m4-6}.'],
        [35, 'Rotation check, no notes: {r1-8}, {r3-6} and {r4-7}. Two of three means rotation is done.'], LOG] }],
    extra: 'It\'s the winter break, so this is a good week to get ahead: {m2-8}, {r2-7}, {r4-8} and the {real:m4}.' },

  { id: 'w2', start: '2026-12-28', title: 'Heat and gases', goal: 'Gas processes come up in most recent papers, and CAP likes thermal expansion in the long problems.',
    sessions: [
      { id: '2a', title: 'Heat, expansion and radiation', min: 60, steps: learn('{r2-8}', 'Lessons {t1} and {t4}.', 'Problems {t1-7} and {t4-6}.', 25, 20) },
      { id: '2b', title: 'Gases and molecules', min: 60, steps: learn('{r3-8}', 'Lesson {t2}.', 'Problems {t2-6} and {t2-8}.') },
      { id: '2c', title: 'Processes, cycles and engines', min: 60, steps: learn('{t1-8}', 'Lesson {t3}.', 'Problems {t3-7} and {t3-8}. The second is hard and worth the time.') }],
    extra: 'The {real:t1}, the {real:t3} and the {real:t4}.' },

  { id: 'w3', start: '2027-01-04', title: 'Fluids', goal: 'Quick to learn, on most papers, and missing from most school courses.',
    sessions: [
      { id: '3a', title: 'Pressure and buoyancy', min: 60, steps: learn('{t3-6}', 'Lesson {f1}.', 'Problems {f1-6} and {f1-7}.') },
      { id: '3b', title: 'Flow and surface tension', min: 60, steps: learn('{m3-6}', 'Lesson {f2}.', 'Problems {f2-6} and {f2-7}.') },
      { id: '3c', title: 'Heat and fluids check, plus a long problem', min: 65, steps: [
        [30, 'No notes: {t2-7}, {t4-8} and {f1-8}. Two of three means you move on.'],
        [30, 'Long problem {L6}, written out in full as if it were being marked.'], LOG] }],
    extra: '{f2-8}, {m4-8} and the {real:f1}.' },

  { id: 'w4', start: '2027-01-11', title: 'Electricity', goal: 'Gauss\'s law, node voltages and capacitors. Fields and circuits together are over a tenth of the multiple choice.',
    sessions: [
      { id: '4a', title: 'Fields, potential and conductors', min: 60, steps: learn('{m3-7}', 'Lesson {e1}.', 'Problems {e1-6} and {e1-7}.') },
      { id: '4b', title: 'Circuits without loops of algebra', min: 60, steps: learn('{m4-7}', 'Lesson {e2}.', 'Problems {e2-6} and {e2-7}.') },
      { id: '4c', title: 'Capacitors and RC circuits', min: 60, steps: learn('{t4-7}', 'Lesson {e3}.', 'Problems {e3-6} and {e3-7}, then the first two parts of {L7}.') }],
    extra: '{e1-8}, {t1-6}, the rest of {L7}, the {real:e1} and the {real:e2}.' },

  { id: 'w5', start: '2027-01-18', title: 'Magnetism and induction', goal: 'Go from hand rules to numbers, graphs and energy.',
    sessions: [
      { id: '5a', title: 'Magnetic forces and fields', min: 60, steps: learn('{m5-6}', 'Lesson {e4}.', 'Problems {e4-6} and {e4-7}.') },
      { id: '5b', title: 'Induction', min: 60, steps: learn('{e2-8}', 'Lesson {e5}.', 'Problems {e5-6} and {e5-7}.') },
      { id: '5c', title: 'Electricity and magnetism check, plus a long problem', min: 65, steps: [
        [30, 'No notes: {e4-8} and {e5-8}, then as many {real:e2} as you have time for.'],
        [30, 'Long problem {L3}.'], LOG] }],
    extra: '{e3-8}, the {real:e4} and the {real:e5}.' },

  { id: 'w6', start: '2027-01-25', title: 'Relativity, photons and atoms', goal: 'About 8% of the multiple choice, from only two lessons.',
    sessions: [
      { id: '6a', title: 'Special relativity', min: 60, steps: learn('{m5-7}', 'Lesson {q1}.', 'Problems {q1-6} and {q1-7}.') },
      { id: '6b', title: 'Photons, atoms and nuclei', min: 60, steps: learn('{m3-8}', 'Lesson {q2}.', 'Problems {q2-6} and {q2-7}.') },
      { id: '6c', title: 'Modern physics check, plus a long problem', min: 65, steps: [
        [25, 'No notes: {q1-8} and {q2-8}.'], [35, 'Long problem {L9}.'], LOG] }],
    extra: 'The {real:q1} and the {real:q2}.' },

  { id: 'w7', start: '2027-02-01', title: 'One session: estimates', goal: 'Light weeks begin, to leave room for the computing contest.',
    sessions: [
      { id: '7a', title: 'Dimensions, scaling and estimates', min: 60, steps: [
        DUE, [15, 'Lesson {s1}, with its checks.'], [20, 'Problems {s1-6} and {s1-8}.'], [15, 'The {real:s1}, quickly. These are free marks in the exam.']] }],
    extra: '{s1-7}.' },

  { id: 'w8', start: '2027-02-08', title: 'One session: energy and orbits', goal: 'Keep the biggest topics warm.',
    sessions: [
      { id: '8a', title: 'Energy, momentum and orbits', min: 60, steps: [
        [25, 'Checks in {m3} and {m5}. Read only what you missed.'], [30, 'Problem {m5-8}, then the {real:m3}.'], LOG] }],
    extra: 'The {real:m5}. If you want more mechanics before the checkpoint, {paper:fma2023:mc}.' },

  { id: 'w9', start: '2027-02-15', title: 'Contest week, then a checkpoint', goal: 'CCC is on Wednesday, February 17. Do nothing before it. Aim for 15 or more on the F=ma paper.',
    sessions: [
      { id: '9a', title: 'Checkpoint: F=ma 2024, timed', min: 75, steps: [[75, 'Take {paper:fma2024:mc}. 25 mechanics questions in 75 minutes.']] },
      { id: '9b', title: 'Mark it and repair', min: 60, steps: [
        [20, 'Mark {paper:fma2024:mc} against the official solutions.'],
        [35, 'Rework every miss from a blank page. If three or more share a topic, reread that lesson.'], LOG] }] },

  { id: 'w10', start: '2027-02-22', shift: true, title: 'Waves and optics', goal: 'About 16% of the multiple choice, and 6 of the 36 long problems on 12 past papers.',
    sessions: [
      { id: '10a', title: 'Waves, sound and Doppler', min: 60, steps: [DUE, [20, 'Lesson {w1}: checks first.'], [25, 'Problems {w1-6}, {w1-7} and {w1-8}.'], LOG] },
      { id: '10b', title: 'Mirrors, refraction and lenses', min: 60, steps: [DUE, [20, 'Lesson {w2}: checks first.'], [25, 'Problems {w2-6} and {w2-7}.'], LOG] },
      { id: '10c', title: 'Interference, films and polarisation', min: 60, steps: [DUE, [20, 'Lesson {w3}: checks first.'], [25, 'Problems {w3-6}, {w3-7} and {w3-8}.'], LOG] }],
    extra: '{w2-8}, the {real:w1} and the {real:w2}.' },

  { id: 'w11', start: '2027-03-01', shift: true, title: 'Long answers, then a checkpoint', goal: 'Target on the 2022 multiple choice: 17 or more. Below that, start the one-hour days next week instead of the week after.',
    sessions: [
      { id: '11a', title: 'Graphs, data and writing it up', min: 65, steps: [
        [10, 'Lesson {s2}: checks first.'], [15, 'Problems {s2-5} and {s2-6}. Draw real graphs on graph paper.'], [5, 'Reread "How to write a long answer" in {s3}.'], [30, 'Long problem {L1}, then mark yourself with the marking scheme.'], LOG] },
      { id: '11b', title: 'Two long problems against the clock', min: 70, steps: [[30, 'Long problem {L4}.'], [30, 'Long problem {L10}.'], [10, 'Mark both strictly. Half-explained steps get half marks.']] },
      { id: '11c', title: 'Checkpoint: CAP 2022 multiple choice', min: 75, steps: [[75, 'Take {paper:cap2022:mc}. Leave its long problems for later.']] }] },

  { id: 'w12', start: '2027-03-08', shift: true, title: 'Repair, then 2023', goal: 'Turn the checkpoint into a short list of weak topics.',
    sessions: [
      { id: '12a', title: 'Mark 2022 and fix the worst topic', min: 60, steps: [[20, 'Mark {paper:cap2022:mc}. It will show which lessons your misses belong to.'], [35, 'Reread the weakest lesson and redo its written problems.'], LOG] },
      { id: '12b', title: 'Two more long problems', min: 65, steps: [[30, 'Long problem {L5}.'], [30, 'Long problem {L11}.'], LOG] },
      { id: '12c', title: 'CAP 2023 multiple choice, marked the same day', min: 95, steps: [[70, 'Take {paper:cap2023:mc}. Aim for 70 minutes this time.'], [25, 'Mark it and log the misses.']] }],
    extra: 'Section B of {paper:cap2016:long} and {paper:cap2015:long}. Read all six and write out the two you like least.' },

  { id: 'w13', start: '2027-03-15', shift: true, title: 'One hour a day: first full paper', goal: 'Three hours on Saturday morning, in one sitting, at a desk.',
    sessions: [
      { id: '13a', title: 'Weakest topic', min: 60, steps: [DUE, [45, 'Take the topic with the most misses in {page:mistakes}. Reread it, then do the real CAP questions at the end of that lesson and {drill:weak:5}.'], LOG] },
      { id: '13b', title: 'Long problems from CAP 2022', min: 70, steps: [[65, 'Section B of {paper:cap2022:long}: two of the three, 33 minutes each.'], LOG] },
      { id: '13c', title: 'A long problem and a mixed drill', min: 60, steps: [[30, 'Long problem {L2}.'], [30, '{paper:cap2017:q1-10}. Three minutes each, then mark them.']] },
      { id: '13d', title: 'Full paper: CAP 2024', min: 180, big: true, steps: [[180, 'Take {paper:cap2024:full}. 9:00 to 12:00, no phone, non-programmable calculator.']] },
      { id: '13e', title: 'Mark the 2024 paper', min: 60, after: '13d', steps: [[60, 'Mark {paper:cap2024:full}. Be strict with the long problems. Log every lost mark.']] }] },

  { id: 'w14', start: '2027-03-22', shift: true, title: 'Second full paper', goal: 'Target: 20 or more on the multiple choice and two long problems nearly complete.',
    sessions: [
      { id: '14a', title: 'Weakest topic', min: 60, steps: [DUE, [45, 'The worst topic from the 2024 paper: lesson, its real CAP questions, then {drill:weak:5}.'], LOG] },
      { id: '14b', title: 'Long problems from CAP 2023', min: 70, steps: [[65, 'Section B of {paper:cap2023:long}: two of the three.'], LOG] },
      { id: '14c', title: 'Long problems: orbits and planets', min: 70, steps: [[35, 'Long problem {L8}.'], [30, 'Long problem {L12}.'], LOG] },
      { id: '14d', title: 'Full paper: CAP 2025', min: 180, big: true, steps: [[180, 'Take {paper:cap2025:full}. Practise your time plan from {s3}.']] },
      { id: '14e', title: 'Mark the 2025 paper', min: 60, after: '14d', steps: [[60, 'Mark {paper:cap2025:full}. Compare with your 2024 result.']] }],
    extra: '{paper:cap2017:q11-25}.' },

  { id: 'w15', start: '2027-03-29', shift: true, title: 'Last full paper', goal: 'Sharpen, don\'t cram. No new topics after Saturday.',
    sessions: [
      { id: '15a', title: 'Weakest topic', min: 60, steps: [DUE, [45, 'The worst topic from the 2025 paper: lesson, its real CAP questions, then {drill:weak:5}.'], LOG] },
      { id: '15b', title: 'Long problems from older papers', min: 70, steps: [[65, 'One each from {paper:cap2018:long} and {paper:cap2017:long}. Pick the ones that look hardest.'], LOG] },
      { id: '15c', title: 'Speed practice', min: 60, steps: [[45, '{paper:cap2018:q1-18}. Two and a half minutes each.'], [15, 'Mark them and rework the misses.']] },
      { id: '15d', title: 'Full paper: CAP 2026', min: 180, big: true, steps: [[180, 'Take {paper:cap2026:full}. Treat it as the real thing.']] },
      { id: '15e', title: 'Mark the 2026 paper', min: 60, after: '15d', steps: [[60, 'Mark {paper:cap2026:full}. Write down three things to remember on the day.']] }] },

  { id: 'w16', start: '2027-04-05', shift: true, title: 'Exam week', goal: 'Rest counts as preparation now.',
    sessions: [
      { id: '16a', title: 'Formulas and mistakes', min: 45, steps: [[20, 'Write the formulas from {page:formulas} from memory, then compare.'], [25, 'Read your whole list in {page:mistakes} once.']] },
      { id: '16b', title: 'Pack and stop', min: 15, steps: [[10, 'Read the exam-day list in {s3}.'], [5, 'Pack pens, ruler, protractor, a non-programmable calculator and a spare battery. Then stop.']] }] },
];
