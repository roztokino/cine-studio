/* Cine Studio — Professional Practice Prompts (Hoser Sections 2a & 2b)
 * Content: CC BY-NC-SA 4.0 · Code: MIT License (György László)
 * Loaded by study-hub/index.html (generic non-tool cinematography module).
 */
window.PP_DATA = window.PP_DATA || {};
(() => {
  const STUDY_QUESTIONS = [
    // ---- FOUNDATION (5) ----
    {
      id: 'pp-focus-ring-nonlinear',
      module: 'Professional Practice',
      difficulty: 'foundation',
      tags: ['Professional Practice', 'DOF', 'Focusing', 'Focus Distance', 'On-Set Workflow'],
      title: 'Why the Focus Ring Moves Further Up Close',
      prompt: 'Look at the markings on a cinema lens barrel: the physical gap between 4\' and 4\'2" is much wider than the gap between 60\' and 120\'. Why does that matter in practice when pulling focus on a moving actor — and why is pulling between 3\' and 6\' so much more demanding than pulling between 20\' and 25\'?',
      hint: 'Think about how far your hand must turn the ring for the same real-world movement, and how shallow the DoF is at close range.',
      source: { label: 'Tania Hoser, Introduction to Cinematography, Section 2b: Camera Assistant Skills, pp. 39, 43' },
      modelAnswer: ''
    },
    {
      id: 'pp-slating-for-the-edit',
      module: 'Professional Practice',
      difficulty: 'foundation',
      tags: ['Professional Practice', 'Slating', 'Post-Production', 'Communication', 'On-Set Workflow'],
      title: 'Slating for the Editor, Not Just the Crew',
      prompt: 'Hoser remarks that slating is "one of the ways a 2nd AC or trainee gets noticed and judged." Imagine an actor is about to deliver an emotional close-up, and the previous take was a partial re-take (pick-up). What decisions should you make about slate size, placement, clap volume, and board markings so the editor has every clue they need without rattling the performer?',
      hint: 'Think about frame size, legibility (holding still), marking P/U, and when an end board (upside down) is the better choice.',
      source: { label: 'Tania Hoser, Introduction to Cinematography, Section 2b: Camera Assistant Skills, pp. 43–45' },
      modelAnswer: ''
    },
    {
      id: 'pp-record-keeping-metadata',
      module: 'Professional Practice',
      difficulty: 'foundation',
      tags: ['Professional Practice', 'Record Keeping', 'Post-Production', 'Filters', 'On-Set Workflow'],
      title: 'Why Camera Metadata Isn\'t Enough',
      prompt: 'Modern digital cameras automatically record metadata like frame rate, ISO, and shutter angle — yet Hoser stresses that 2nd ACs should still keep a notebook and transfer notes onto neat camera report sheets. What crucial details does a camera fail to capture reliably on its own, and who depends on those sheets weeks after wrap?',
      hint: 'Think about glass filters in a matte box, camera height, reshoot continuity, and what happens if a production repeats a setup days later.',
      source: { label: 'Tania Hoser, Introduction to Cinematography, Section 2b: Camera Assistant Skills, p. 45' },
      modelAnswer: ''
    },
    {
      id: 'pp-schedule-house-of-cards',
      module: 'Professional Practice',
      difficulty: 'foundation',
      tags: ['Professional Practice', 'Pre-Production', 'Scheduling', 'Budget', 'Communication'],
      title: 'The Call Sheet & The "House of Cards"',
      prompt: 'The chapter compares the shooting schedule to a "house of cards." You read next week\'s draft schedule and notice a complex window-lit interior has been given only 45 minutes — which you know isn\'t realistic. When should you speak up, who should you talk to, and what is the knock-on cost if you stay quiet until the shoot day?',
      hint: 'Consider how many other departments, locations, and cast bookings depend on each single scene finishing inside its planned slot.',
      source: { label: 'Tania Hoser, Introduction to Cinematography, Section 2a: Working on Set: Professional Practice, p. 22' },
      modelAnswer: ''
    },
    {
      id: 'pp-anticipation-f1-crew',
      module: 'Professional Practice',
      difficulty: 'foundation',
      tags: ['Professional Practice', 'Crew Roles', 'On-Set Workflow', 'Communication', 'Focusing'],
      title: 'Anticipation vs. Technical Skill on a Moving Set',
      prompt: 'Hoser compares a film crew to a Formula 1 pit crew and argues that as a camera assistant or trainee, "your ears, eyes, and your ability to anticipate changes, are at least as important as your technical skill." Describe a realistic moment during a shot change where quietly paying attention saves the department several minutes — without anyone having to ask you for help.',
      hint: 'Watch what happens right after a wide shot finishes: lenses, filters, power, marks, monitor placement, or weather protection.',
      source: { label: 'Tania Hoser, Introduction to Cinematography, Section 2a: Working on Set: Professional Practice, pp. 25–26' },
      modelAnswer: ''
    },

    // ---- INTERMEDIATE (5) ----
    {
      id: 'pp-focus-as-storytelling',
      module: 'Professional Practice',
      difficulty: 'intermediate',
      tags: ['Professional Practice', 'DOF', 'Focusing', 'Storytelling', 'Framing'],
      title: 'Focus Pulling as Emotional Storytelling',
      prompt: '1st AC Julian Bucknall says "I hate pulling with dialogue unless there is a specific reason. You can leave the focus on the person in the foreground even when the other person is talking, if their reaction is more important." Think of a two-person argument or confession scene. When would you snap focus, when would you ease it slowly, and when would you refuse to pull focus at all?',
      hint: 'Treat focus as deciding who holds the power in the frame — and notice how easing a pull hides the technique whereas snapping draws attention to it.',
      source: { label: 'Tania Hoser, Introduction to Cinematography, Section 2b: Camera Assistant Skills, pp. 38, 41, 43' },
      modelAnswer: ''
    },
    {
      id: 'pp-optical-workarounds-diopters',
      module: 'Professional Practice',
      difficulty: 'intermediate',
      tags: ['Professional Practice', 'DOF', 'Focusing', 'Diopters', 'Filters', 'Focal Length', 'Budget'],
      title: 'Workarounds When a Lens Won\'t Do What You Need',
      prompt: 'A director wants a razor-sharp close-up of a watch in the foreground and a distant doorway simultaneously sharp, or wants a macro shot closer than the lens\'s minimum focus. Compare using diopters, a split-field diopter, or a tilt-shift lens — and explain what hidden visual flaws (like the transition line, frame breathing, or non-parfocal stills zooms) you have to watch for on set.',
      hint: 'Check where you hide a split-field diopter\'s transition line, how camera movement can disguise focus breathing on a zoom, and the cost vs. optical quality trade-off.',
      source: { label: 'Tania Hoser, Introduction to Cinematography, Section 2b: Camera Assistant Skills, pp. 39, 43' },
      modelAnswer: ''
    },
    {
      id: 'pp-peaking-vs-watching-actors',
      module: 'Professional Practice',
      difficulty: 'intermediate',
      tags: ['Professional Practice', 'Focusing', 'Focus Peaking', 'Monitors', 'On-Set Workflow'],
      title: 'Focus Peaking vs. Watching the Actors by Eye',
      prompt: 'Roughly half of working focus pullers use monitor focus peaking (and/or CineTape), while the other half refuse to rely on it. On a long-lens shot of an actor walking toward camera up a flight of stairs, why can staring at a peaking monitor actually hurt your focus pull — and in what kinds of shots do you genuinely have no choice but to use the monitor?',
      hint: 'Think about foreshortening on a long lens (hard to read depth on a flat 2D screen), anticipating actor movement before it happens, and blind/spin-around camera moves where you can\'t see the actor directly.',
      source: { label: 'Tania Hoser, Introduction to Cinematography, Section 2b: Camera Assistant Skills, pp. 41–42' },
      modelAnswer: ''
    },
    {
      id: 'pp-shoot-the-rehearsal',
      module: 'Professional Practice',
      difficulty: 'intermediate',
      tags: ['Professional Practice', 'On-Set Workflow', 'Exposure', 'Focusing', 'Communication', 'Crew Roles'],
      title: '"Let\'s Shoot the Rehearsal" — Risk vs. Opportunity',
      prompt: 'Right before blocking and camera rehearsals finish, the director calls "Let\'s shoot the rehearsal." Why can this produce magical performances — and yet put the camera department in a tough spot? As the DP or 1st AC, what baseline checks should already be in place, and how should you flag a serious exposure or focus problem without disrupting the moment?',
      hint: 'Remember the rule about when and to whom assistants flag technical issues — especially if the director decides they don\'t need another take.',
      source: { label: 'Tania Hoser, Introduction to Cinematography, Section 2a: Working on Set: Professional Practice, pp. 31–32' },
      modelAnswer: ''
    },
    {
      id: 'pp-protecting-kit-tradeoffs',
      module: 'Professional Practice',
      difficulty: 'intermediate',
      tags: ['Professional Practice', 'Equipment Protection', 'Safety', 'Filters', 'On-Set Workflow'],
      title: 'Protecting the Camera Without Creating a New Failure',
      prompt: 'Every protective fix on a camera has a hidden side-effect: sealing a camera in a rain bag stops water, adding an optical flat stops flying debris, and strapping a camera to a vehicle enables dynamic shots. Using the chapter\'s warnings, explain what new risk each of those solutions introduces — and how a crew prevents the protection itself from ruining the shot or injuring someone.',
      hint: 'Think about heat buildup inside plastic bags, car airbags that stay live even with fuses pulled, and the difference between a 1st AC\'s authority to protect gear versus the Key Grip\'s role checking rigging safety.',
      source: { label: 'Tania Hoser, Introduction to Cinematography, Section 2a: Working on Set: Professional Practice, pp. 28, 35–36' },
      modelAnswer: ''
    }
  ];

  Object.assign(window.PP_DATA, { STUDY_QUESTIONS });
})();
