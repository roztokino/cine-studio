/* Depth of Field Studio — Study Hub Topics, Prompts & Guide Demos (CC BY-NC-SA 4.0 / MIT) */
window.DOF_DATA = window.DOF_DATA || {};
(() => {
  const STUDY_TOPICS = {
    all: 'All Topics',
    story: 'Storytelling & Craft',
    core: 'Core DoF & Framing',
    sensors: 'Sensors & Mobile',
    rack: 'Rack Focus & Editing',
    diffraction: 'Exposure & Macro',
    anamorphic: 'Anamorphic & Format'
  };

  const STUDY_DIFFICULTIES = {
    all: 'Any Level',
    foundation: 'Foundation',
    intermediate: 'Intermediate',
    advanced: 'Advanced'
  };

  const STUDY_QUESTIONS = [
    // ---- FOUNDATION (4) ----
    {
      id: 'art-limitations',
      module: 'DOF',
      tags: ['DOF', 'Storytelling', 'ISO / Noise', 'Exposure', 'Lenses'],
      topic: 'story',
      difficulty: 'foundation',
      title: 'Technical Artifacts as Film Language',
      prompt: 'Shallow DoF began as an unwanted physical side-effect of lenses — and artists later turned it into visual language. Think of two other technical limitations or imperfections in photography/cinematography that became creative tools (e.g., high-ISO noise, motion blur, lens flare, film grain). How do filmmakers use them to convey mood or meaning?',
      hint: 'Ask yourself: when does a “flaw” stop distracting the audience and start signaling memory, urgency, dreaminess, or documentary grit?',
      modelAnswer: 'High-ISO noise or coarse film grain signals raw immediacy, documentary authenticity, or night-time grit. Motion blur can evoke speed, panic, or an altered state of mind. Lens flare suggests blinding realism, heat, or nostalgia. Like shallow DoF, each began as a hardware constraint before artists adopted it as expressive grammar.',
      faqSection: 'ref-tool-faq'
    },
    {
      id: 'shallow-ws-deep-cu',
      module: 'DOF',
      tags: ['DOF', 'Aperture', 'Focal Length', 'Focus Distance', 'Sensors', 'Framing', 'Shot Size'],
      topic: 'core',
      difficulty: 'foundation',
      title: 'Breaking the Stereotype: Shallow WS & Deep CU',
      prompt: 'We habitually pair Wide Shots (WS) with deep DoF and Close-Ups (CU) with shallow DoF. Using the visualiser or your own reasoning, how could you intentionally shoot (a) a shallow-DoF Wide Shot, and (b) a large-DoF Close-Up?',
      preset: { sensorId: 'ff', focalMm: 24, ap: 1.4, focusM: 1.1, heroM: 1.1, fgM: 0.65, bgM: 18, anamorphic: false },
      hint: 'Remember the four levers together: aperture (N), distance (u), focal length (f), and sensor size (c) — not just f-stop alone.',
      modelAnswer: '(a) Shallow WS: use a very fast aperture (e.g., f/1.4), a larger sensor (Full Frame or larger), place the foreground subject relatively close, and keep the background far away — or use the Brenizer/panorama method in stills. (b) Deep CU: stop down (f/8–f/16 with sufficient light), use a smaller sensor, or step slightly back with a longer framing crop rather than pushing right up to the minimum focus distance.',
      faqSection: 'ref-limits'
    },
    {
      id: 'phone-portrait-mode',
      module: 'DOF',
      tags: ['DOF', 'Smartphones', 'Sensors', 'Focal Length', 'Framing'],
      topic: 'sensors',
      difficulty: 'foundation',
      title: 'Why Smartphones Need “Portrait” Mode',
      prompt: 'Why is it inherently hard to create a shallow-DoF image physically on a smartphone? How does computational “Portrait” mode solve this — and how does that mirror the way your own eye and brain work together?',
      hint: 'Look at two physical constraints on a phone: tiny sensor size and short focal length needed for wide selfie/standard framing.',
      modelAnswer: 'Smartphones combine tiny sensors with very short focal lengths (needed for compact bodies and wide angles), producing naturally deep — almost infinite — DoF. Portrait mode uses depth sensing (dual cameras, dual-pixel disparity, or LiDAR) plus software masking to simulate optical blur computationally. It mirrors the exact same partnership as the human eye + brain: a physically limited lens supported by a powerful processing unit.',
      faqSection: 'ref-fov'
    },
    {
      id: 'small-sensor-camcorders',
      module: 'DOF',
      tags: ['DOF', 'Historical Gear', 'Sensors', 'Focal Length', 'Aperture'],
      topic: 'sensors',
      difficulty: 'foundation',
      title: 'Old Video Cameras: VHS, Hi8 & miniDV',
      prompt: 'Why is it inherently hard to create a shallow-DoF image on an older video camera (such as a VHS, Hi8, miniDV, or Betacam camcorder)? Compare your answer to the smartphone “Portrait” mode question above.',
      preset: { sensorId: 'phone', focalMm: 6, ap: 2.0, focusM: 1.5, heroM: 1.5, fgM: 0.9, bgM: 12, anamorphic: false },
      hint: 'Think about the physical sensor size and focal length used to achieve normal framing — it is the exact same physics as a modern smartphone.',
      modelAnswer: 'Just like smartphones, classic consumer and broadcast camcorders (VHS, Hi8, miniDV, Betacam) used very small image sensors (often ⅓-inch to ⅔-inch). To achieve a normal field of view on a tiny sensor, the lens must use a very short focal length — keeping the entrance pupil small and making the DoF inherently deep, even at wide apertures like f/1.8 or f/2. That is why “shallow DoF” remained rare outside 35 mm film and expensive large-sensor productions until DSLRs like the Canon 5D Mark II arrived.',
      faqSection: 'ref-fov'
    },
    {
      id: 'monsters-35mm-adapter',
      module: 'DOF',
      tags: ['DOF', 'Historical Gear', 'Adapters', 'Lenses', 'Sensors', 'Focusing'],
      topic: 'sensors',
      difficulty: 'intermediate',
      title: 'Workaround: 35 mm Lens Adapters (“Monsters”)',
      prompt: 'Before affordable large-sensor digital cinema cameras existed, what practical workarounds did indie filmmakers use to get shallow DoF from small-sensor video cameras? Consider Gareth Edwards’ 2010 film Monsters, shot on a Sony PMW-EX3.',
      hint: 'If the sensor inside the camera is too small, how could you still capture the larger image circle — and shallower DoF — of a 35 mm still or cinema lens?',
      modelAnswer: 'Filmmakers mounted a 35 mm lens adapter (ground-glass adapter) in front of the small-sensor camcorder. On Monsters (2010), Gareth Edwards paired a Sony PMW-EX3 (½-inch sensor) with a Letus Ultimate 35 mm adapter and a Nikon SLR 50 mm lens: the 35 mm lens projected a shallow-DoF image onto a frosted ground glass (often vibrating to hide grain), and the camcorder simply filmed that ground glass. It worked visually, though it lost light, added bulk, and required manual focus.',
      faqSection: 'ref-fov'
    },
    {
      id: 'move-closer-experiment',
      module: 'DOF',
      tags: ['DOF', 'Focus Distance', 'Aperture', 'Framing'],
      topic: 'core',
      difficulty: 'foundation',
      title: 'Hands-On Distance Experiment',
      prompt: 'Try this with your own camera or phone (or test it in the visualiser): keep the aperture fixed at f/4 or f/5.6, start 4 m from your subject, then move to 2 m, and finally 1 m. Describe how much the DoF and background blur change without touching the f-stop.',
      preset: { sensorId: 'ff', focalMm: 35, ap: 4.0, focusM: 2.0, heroM: 2.0, fgM: 1.0, bgM: 14, anamorphic: false },
      hint: 'Because subject distance (u) is squared in the DoF equation, halving your distance shrinks DoF far more than opening the aperture by one stop.',
      modelAnswer: 'Even with a “slow” f/4 or f/5.6 lens, stepping closer transforms the frame: cutting distance from 4 m to 2 m reduces total DoF to roughly one-quarter (¼×); moving to 1 m cuts it to roughly one-sixteenth (¹⁄₁₆×) of the 4 m shot — costing zero stops of light.',
      faqSection: 'ref-pupil'
    },

    // ---- INTERMEDIATE (4) ----
    {
      id: 'why-ws-deep-easy',
      module: 'DOF',
      tags: ['DOF', 'Focal Length', 'Focus Distance', 'Shot Size', 'Sensors'],
      topic: 'core',
      difficulty: 'intermediate',
      title: 'Why Is a Deep WS Easy — and a Shallow WS Hard?',
      prompt: 'Using the DoF equation’s relationship between focal length (f) and subject distance (u), explain in plain language why it is inherently easier to get large DoF in a Wide Shot than a Close-Up — and inherently harder to get shallow DoF in a Wide Shot.',
      preset: { sensorId: 'ff', focalMm: 24, ap: 2.8, focusM: 3.5, heroM: 3.5, fgM: 1.2, bgM: 18, anamorphic: false },
      hint: 'Compare both numbers together: in a Wide Shot, f is small AND u is usually large (remember: u is squared on top, f is squared on the bottom).',
      modelAnswer: 'In a Wide Shot, focal length (f) is short (making f² small) and subjects are typically further away (making u² large) — both push total DoF dramatically deeper. Making a WS shallow fights physics on both fronts: you need an unusually fast lens, a very large sensor, and/or a subject placed very close to the glass. Conversely, in a Close-Up, u is tiny and f is often longer, making shallow DoF effortless and deep DoF demanding.',
      faqSection: 'ref-limits'
    },
    {
      id: 'deep-focus-craft',
      module: 'DOF',
      tags: ['DOF', 'Deep Focus', 'Storytelling', 'Framing', 'Blocking', 'Shot Size'],
      topic: 'story',
      difficulty: 'intermediate',
      title: 'Why Deep Focus Tests Craft',
      prompt: 'A large-DoF image (often a Wide Shot) is frequently seen as a stronger test of a director’s and cinematographer’s mastery than a shallow Medium Shot or Close-Up. Why? List the visual tools you must control instead of relying on blur.',
      preset: { sensorId: 'ff', focalMm: 24, ap: 11, focusM: 2.6, heroM: 2.6, fgM: 1.2, bgM: 16, anamorphic: false },
      hint: 'When everything is equally sharp, nothing shouts “look here” automatically — what else guides the human eye across a frame?',
      modelAnswer: 'Shallow DoF is the “easy” spotlight: blur automatically suppresses everything except the sharp subject. In deep focus, the eye is free to wander, so the director and cinematographer must choreograph attention intentionally using light & contrast, colour accents, movement, framing/leading lines, and actor blocking across depth planes.',
      faqSection: 'ref-tool-faq'
    },
    {
      id: 'rack-vs-deep-staging',
      module: 'DOF',
      tags: ['DOF', 'Rack Focus', 'Deep Focus', 'Focusing', 'Blocking', 'Storytelling'],
      topic: 'rack',
      difficulty: 'intermediate',
      title: 'Rack Focus vs. Deep Staging in Depth',
      prompt: 'Imagine two characters (or a character and an important prop) at different distances from the camera. Outline two practical ways to play the same dramatic beat: (a) using a rack focus, and (b) holding deep focus without pulling focus. How does each feel different to the audience?',
      preset: { sensorId: 's35', focalMm: 75, ap: 2.0, focusM: 1.2, heroM: 3.6, fgM: 1.2, bgM: 18, subjectType: 'female', fgType: 'clapper', anamorphic: false },
      hint: 'Double-click the FG prop and the Subject in the Window to feel the timing of a focus shift, then imagine opening up focus depth and letting the actors move or light shift.',
      modelAnswer: '(a) Rack focus forcefully redirects attention at an exact beat — acting like an in-camera cut that controls suspense and timing (ideal for reveals or reactions). (b) Deep focus preserves both elements simultaneously, letting the viewer feel the connection or irony between them and choose when to look across — guided by a glance, a step into light, or a line delivery.',
      faqSection: 'ref-tool-faq'
    },
    {
      id: 'macro-apertures-tradeoffs',
      module: 'DOF',
      tags: ['DOF', 'Macro', 'Aperture', 'Diffraction', 'Exposure', 'ISO / Noise', 'Circle of Confusion'],
      topic: 'diffraction',
      difficulty: 'intermediate',
      title: 'Macro Photography: f/11–f/32 & Its Side-Effects',
      prompt: 'Why do macro photographers routinely stop down to f/11–f/32 and beyond? What interconnected practical side-effects does that trigger (exposure/lighting, heat, ISO/noise, and optical sharpness)?',
      preset: { sensorId: 'mft', focalMm: 25, ap: 16, focusM: 0.75, heroM: 0.75, fgM: 0.5, bgM: 10, subjectType: 'chart', bgType: 'linepair', anamorphic: false },
      hint: 'Check what happens to the Airy disc (µm) vs. CoC readout when you stop down past f/11 on a smaller sensor, and think about how much light you lose every 2 stops.',
      modelAnswer: 'At macro proximity, subject distance (u²) is tiny, creating razor-thin DoF — stopping down is essential just to keep key subject details acceptably sharp. Side-effects cascade: (1) massive light loss requiring intense lighting (generating heat on delicate subjects) or flash; (2) higher ISO (benefiting from dual-native ISO cameras to manage noise); and (3) diffraction softening, where the Airy disc grows larger than CoC/pixel pitch and blurs fine textures even inside DoF.',
      faqSection: 'ref-diffraction'
    },

    // ---- ADVANCED (4) ----
    {
      id: 'blurred-attention-tension',
      module: 'DOF',
      tags: ['DOF', 'Storytelling', 'Framing', 'Focus Distance', 'Blocking'],
      topic: 'story',
      difficulty: 'advanced',
      title: 'Drawing Attention to the Out-of-Focus Frame',
      prompt: 'Usually we look at whatever is sharp. Can you think of a film scene (for example, Son of Saul) where a director/cinematographer shoots shallow DoF yet deliberately makes your attention crave the blurred part of the image? How would you design a shot like that to create tension?',
      preset: { sensorId: 'ff', focalMm: 85, ap: 1.4, focusM: 1.5, heroM: 1.5, fgM: 0.85, bgM: 10, bgType: 'figure', anamorphic: false },
      hint: 'Think about sound, motion, colour, or human silhouettes happening just outside the focus plane while staying locked on a sharp foreground face.',
      modelAnswer: 'By holding shallow focus tightly on a character’s face while staging crucial action, movement, bright colour, or off-plane sound behind them (as in Son of Saul), the filmmaker forces the audience to strain past the sharp subject to decipher what is happening in the blur — generating unease, moral claustrophobia, and psychological tension without graphically showing everything.',
      faqSection: 'ref-tool-faq'
    },
    {
      id: 'editing-reading-time',
      module: 'DOF',
      tags: ['DOF', 'Editing', 'Deep Focus', 'Shot Size', 'Storytelling'],
      topic: 'rack',
      difficulty: 'advanced',
      title: 'Editing Rhythm: Deep WS vs. Shallow CU',
      prompt: 'Because the eye can wander across more legible details in a large-DoF Wide Shot, how does DoF influence editing pace and shot duration? Compare how long you need to hold a deep-focus WS versus a shallow-focus CU for the audience to “read” the image.',
      hint: 'Think about how quickly the brain processes a single sharp face versus scanning foreground, midground, and background relationships.',
      modelAnswer: 'A shallow-focus CU pre-filters information for the brain, so viewers grasp its meaning rapidly — allowing tighter cutting. A deep-focus WS packs multiple active planes into one frame, so the viewer needs more saccades and time to scan and decipher relationships. Cutting away too quickly from a deep WS leaves the image feeling rushed or unread; holding it longer turns the shot into an active discovery.',
      faqSection: 'ref-tool-faq'
    },
    {
      id: 'coc-viewing-distance',
      module: 'DOF',
      tags: ['DOF', 'Circle of Confusion', 'Viewing Distance', 'On-Set Workflow', 'Focusing', 'Smartphones'],
      topic: 'sensors',
      difficulty: 'advanced',
      title: 'Display Size, Viewing Distance & CoC',
      prompt: 'Explain why “acceptable sharpness” (CoC) is not fixed inside the camera alone. How does the exact same shot behave differently on a smartphone screen held at arm’s length versus a cinema screen — and what does that mean for judging focus on set?',
      hint: 'Think about magnification and the angle the blur circle covers on your retina when you enlarge the image or sit closer to it.',
      modelAnswer: 'The sensor captures light identically regardless of playback. DoF only becomes real when the image is enlarged and viewed from a specific distance: a tiny blur circle that looks razor-sharp on a phone or small on-camera monitor can magnify into visibly soft focus on a giant cinema screen viewed from the front rows. That is why focus pullers use large calibrated monitors and peaking/magnification rather than trusting small thumbnails.',
      faqSection: 'ref-coc'
    },
    {
      id: 'anamorphic-feel',
      module: 'DOF',
      tags: ['DOF', 'Anamorphic', 'Lenses', 'Bokeh', 'Focal Length', 'VFX', 'Circle of Confusion'],
      topic: 'anamorphic',
      difficulty: 'advanced',
      title: 'Why Anamorphic “Feels” Shallower & VFX Blur',
      prompt: 'Toggle Anamorphic 2.0× on with the Night Sky & Stars backdrop (∞) and inspect out-of-focus highlights. Explain (a) why cinematographers experience shallower DoF on anamorphic lenses even though vertical DoF equals spherical f, and (b) why VFX must match “ellipses of confusion.”',
      preset: { sensorId: 's35', focalMm: 50, ap: 2.0, focusM: 2.8, heroM: 2.8, fgM: 1.2, bgM: 18, infBg: 'stars', anamorphic: true, squeeze: 2.0 },
      hint: 'Compare what spherical focal length matches the horizontal width of a 50 mm 2× anamorphic lens, and look at the stretched oval shape of out-of-focus stars.',
      modelAnswer: '(a) A 2× anamorphic lens squeezes double the horizontal width onto the sensor, so DPs step up to longer focal lengths (e.g., 50 mm instead of 25 mm) for the same horizontal framing — that longer focal length is what narrows DoF. (b) Out-of-focus highlights stretch vertically into 2:1 oval “ellipses of confusion” on screen; adding circular CG defocus breaks realism immediately.',
      faqSection: 'ref-cml-anamorphic'
    }
  ];

  const STUDY_GUIDE_DEMOS = {
    shallow: { label: 'Shallow focus (f/1.4)', preset: { sensorId: 'ff', focalMm: 35, ap: 1.4, heroM: 2.0, fgM: 1.2, bgM: 16, focusM: 2.0, lighting: 'daylight', bgType: 'figure', fgType: 'linepair', subjectType: 'female' } },
    deep: { label: 'Deep focus (f/11)', preset: { sensorId: 'ff', focalMm: 24, ap: 11, heroM: 2.4, fgM: 1.2, bgM: 16, focusM: 2.4, lighting: 'daylight', bgType: 'figure', fgType: 'linepair', subjectType: 'female' } },
    isolate: { label: 'Isolation (85 mm f/1.4)', preset: { sensorId: 'ff', focalMm: 85, ap: 1.4, heroM: 3.0, fgM: 1.3, bgM: 16, focusM: 3.0, lighting: 'golden', bgType: 'bokehwall', fgType: 'none', subjectType: 'female' } },
    dist2m: { label: '50 mm f/2.8 @ 2 m', preset: { sensorId: 'ff', focalMm: 50, ap: 2.8, heroM: 2.0, fgM: 1.1, bgM: 16, focusM: 2.0, lighting: 'daylight', bgType: 'figure', fgType: 'none', subjectType: 'female' } },
    dist4m: { label: '50 mm f/2.8 @ 4 m (4× DoF)', preset: { sensorId: 'ff', focalMm: 50, ap: 2.8, heroM: 4.0, fgM: 1.4, bgM: 16, focusM: 4.0, lighting: 'daylight', bgType: 'figure', fgType: 'none', subjectType: 'female' } },
    fl100: { label: '100 mm f/2.8 @ 4 m (¼× DoF)', preset: { sensorId: 'ff', focalMm: 100, ap: 2.8, heroM: 4.0, fgM: 1.4, bgM: 16, focusM: 4.0, lighting: 'daylight', bgType: 'figure', fgType: 'none', subjectType: 'female' } },
    scenA: { label: 'Scenario A: f/4 @ 1.2 m', preset: { sensorId: 'ff', focalMm: 35, ap: 4.0, heroM: 1.2, fgM: 0.7, bgM: 12, focusM: 1.2, lighting: 'daylight', bgType: 'figure', fgType: 'none', subjectType: 'female' } },
    scenB: { label: 'Scenario B: f/2.8 @ 2.4 m', preset: { sensorId: 'ff', focalMm: 35, ap: 2.8, heroM: 2.4, fgM: 1.2, bgM: 16, focusM: 2.4, lighting: 'daylight', bgType: 'figure', fgType: 'none', subjectType: 'female' } },
    scenC: { label: 'Scenario C: close-up @ 0.65 m', preset: { sensorId: 'ff', focalMm: 50, ap: 8.0, heroM: 0.65, fgM: 0.5, bgM: 10, focusM: 0.65, lighting: 'studio', bgType: 'sweep', fgType: 'none', subjectType: 'chart' } },
    myth24: { label: 'Matched 24 mm @ 1.5 m', preset: { sensorId: 'ff', focalMm: 24, ap: 2.8, heroM: 1.5, fgM: 0.9, bgM: 16, focusM: 1.5, lighting: 'daylight', bgType: 'figure', fgType: 'none', subjectType: 'female' } },
    myth100: { label: 'Matched 100 mm @ 6.2 m', preset: { sensorId: 'ff', focalMm: 100, ap: 2.8, heroM: 6.2, fgM: 2.2, bgM: 20, focusM: 6.2, lighting: 'daylight', bgType: 'figure', fgType: 'none', subjectType: 'female' } }
  };

  Object.assign(window.DOF_DATA, { STUDY_TOPICS, STUDY_DIFFICULTIES, STUDY_QUESTIONS, STUDY_GUIDE_DEMOS });
})();
