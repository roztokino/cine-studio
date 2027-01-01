/* Cine Studio — Central Curriculum Registry (curriculum.js)
 * Add future tools (e.g. Split Diopter, Exposure) by appending a module object below.
 * Both the Modules tab, Combined Practice workbook, and References tab update automatically.
 */
window.CINE_CURRICULUM = {
  modules: [
    {
      id: 'dof-studio',
      title: 'Depth of Field Studio',
      shortTitle: 'Depth of Field',
      status: 'live',
      toolUrl: '../tools/dof-studio/',
      description: 'Explore aperture, focal length, subject distance, sensor size, anamorphic squeeze, hyperfocal distance, and diffraction.',
      guideSummary: [
        'Understand how the four main levers — aperture (N), subject distance (u), focal length (f), and circle of confusion (c) — work together.',
        'See why wide shots naturally favour deep focus while close-ups naturally favour shallow focus.',
        'Compare sensor sizes (smartphone, Super 16, Super 35, Full Frame, Large Format) and 2× anamorphic ellipses of confusion.',
        'Learn how rack focus, deep staging, and diffraction shape real-world visual storytelling.'
      ],
      references: [
        { term: 'Hyperfocal distance (H)', formula: 'H ≈ f² / (N · c) + f', note: 'Focusing at H gives acceptable sharpness from H/2 to ∞.' },
        { term: 'Near / Far limits', formula: 'Dn = H·u / (H + u − f), Df = H·u / (H − u + f)', note: 'Distance u² dominates shallow-focus changes.' },
        { term: 'Entrance pupil diameter', formula: 'D = f / N', note: 'Controls background blur magnitude at infinity for a given angle of view.' },
        { term: 'Airy disc (diffraction)', formula: 'd ≈ 2.44 · λ · N', note: 'At small apertures (f/11–f/32), diffraction softens fine detail.' }
      ],
      prompts: [
        {
          id: 'dof-art-limitations',
          difficulty: 'foundation',
          title: 'Technical Artifacts as Film Language',
          prompt: 'Shallow DoF began as an unwanted physical side-effect of lenses — and artists later turned it into visual language. Think of two other technical limitations or imperfections in photography/cinematography that became creative tools (e.g., high-ISO noise, motion blur, lens flare, film grain). How do filmmakers use them to convey mood or meaning?',
          hint: 'Ask yourself: when does a "flaw" stop distracting the audience and start signaling memory, urgency, dreaminess, or documentary grit?',
          answer: 'High-ISO noise or coarse film grain signals raw immediacy, documentary authenticity, or night-time grit. Motion blur can evoke speed, panic, or an altered state of mind. Lens flare suggests blinding realism, heat, or nostalgia. Like shallow DoF, each began as a hardware constraint before artists adopted it as expressive grammar.'
        },
        {
          id: 'dof-shallow-ws-deep-cu',
          difficulty: 'foundation',
          title: 'Breaking the Stereotype: Shallow WS & Deep CU',
          prompt: 'We habitually pair Wide Shots (WS) with deep DoF and Close-Ups (CU) with shallow DoF. Using the visualiser or your own reasoning, how could you intentionally shoot (a) a shallow-DoF Wide Shot, and (b) a large-DoF Close-Up?',
          hint: 'Remember the four levers together: aperture (N), distance (u), focal length (f), and sensor size (c) — not just f-stop alone.',
          answer: '(a) Shallow WS: use a very fast aperture (e.g., f/1.4), a larger sensor (Full Frame or larger), place the foreground subject relatively close, and keep the background far away — or use the Brenizer/panorama method in stills. (b) Deep CU: stop down (f/8–f/16 with sufficient light), use a smaller sensor, or step slightly back with a longer framing crop rather than pushing right up to the minimum focus distance.'
        },
        {
          id: 'dof-phone-portrait-mode',
          difficulty: 'foundation',
          title: 'Why Smartphones Need "Portrait" Mode',
          prompt: 'Why is it inherently hard to create a shallow-DoF image physically on a smartphone? How does computational "Portrait" mode solve this — and how does that mirror the way your own eye and brain work together?',
          hint: 'Look at two physical constraints on a phone: tiny sensor size and short focal length needed for wide selfie/standard framing.',
          answer: 'Smartphones combine tiny sensors with very short focal lengths (needed for compact bodies and wide angles), producing naturally deep — almost infinite — DoF. Portrait mode uses depth sensing (dual cameras, dual-pixel disparity, or LiDAR) plus software masking to simulate optical blur computationally. It mirrors the exact same partnership as the human eye + brain: a physically limited lens supported by a powerful processing unit.'
        },
        {
          id: 'dof-small-sensor-camcorders',
          difficulty: 'foundation',
          title: 'Old Video Cameras: VHS, Hi8 & miniDV',
          prompt: 'Why is it inherently hard to create a shallow-DoF image on an older video camera (such as a VHS, Hi8, miniDV, or Betacam camcorder)? Compare your answer to the smartphone "Portrait" mode question above.',
          hint: 'Think about the physical sensor size and focal length used to achieve normal framing — it is the exact same physics as a modern smartphone.',
          answer: 'Just like smartphones, classic consumer and broadcast camcorders (VHS, Hi8, miniDV, Betacam) used very small image sensors (often ⅓-inch to ⅔-inch). To achieve a normal field of view on a tiny sensor, the lens must use a very short focal length — keeping the entrance pupil small and making the DoF inherently deep, even at wide apertures like f/1.8 or f/2. That is why "shallow DoF" remained rare outside 35mm film and expensive large-sensor productions until DSLRs like the Canon 5D Mark II arrived.'
        },
        {
          id: 'dof-move-closer-experiment',
          difficulty: 'foundation',
          title: 'Hands-On Distance Experiment',
          prompt: 'Try this with your own camera or phone (or test it in the visualiser): keep the aperture fixed at f/4 or f/5.6, start 4 m from your subject, then move to 2 m, and finally 1 m. Describe how much the DoF and background blur change without touching the f-stop.',
          hint: 'Because subject distance (u) is squared in the DoF equation, halving your distance shrinks DoF far more than opening the aperture by one stop.',
          answer: 'Even with a "slow" f/4 or f/5.6 lens, stepping closer transforms the frame: cutting distance from 4 m to 2 m reduces total DoF to roughly one-quarter (¼×); moving to 1 m cuts it to roughly one-sixteenth (¹⁄₁₆×) of the 4 m shot — costing zero stops of light.'
        },
        {
          id: 'dof-monsters-35mm-adapter',
          difficulty: 'intermediate',
          title: 'Workaround: 35mm Lens Adapters ("Monsters")',
          prompt: 'Before affordable large-sensor digital cinema cameras existed, what practical workarounds did indie filmmakers use to get shallow DoF from small-sensor video cameras? Consider Gareth Edwards’ 2010 film Monsters, shot on a Sony PMW-EX3.',
          hint: 'If the sensor inside the camera is too small, how could you still capture the larger image circle — and shallower DoF — of a 35mm still or cinema lens?',
          answer: 'Filmmakers mounted a 35mm lens adapter (ground-glass adapter) in front of the small-sensor camcorder. On Monsters (2010), Gareth Edwards paired a Sony PMW-EX3 (½-inch sensor) with a Letus Ultimate 35mm adapter and a Nikon SLR 50mm lens: the 35mm lens projected a shallow-DoF image onto a frosted ground glass (often vibrating to hide grain), and the camcorder simply filmed that ground glass. It worked visually, though it lost light, added bulk, and required manual focus.'
        },
        {
          id: 'dof-why-ws-deep-easy',
          difficulty: 'intermediate',
          title: 'Why Is a Deep WS Easy — and a Shallow WS Hard?',
          prompt: 'Using the DoF equation’s relationship between focal length (f) and subject distance (u), explain in plain language why it is inherently easier to get large DoF in a Wide Shot than a Close-Up — and inherently harder to get shallow DoF in a Wide Shot.',
          hint: 'Compare both numbers together: in a Wide Shot, f is small AND u is usually large (remember: u is squared on top, f is squared on the bottom).',
          answer: 'In a Wide Shot, focal length (f) is short (making f² small) and subjects are typically further away (making u² large) — both push total DoF dramatically deeper. Making a WS shallow fights physics on both fronts: you need an unusually fast lens, a very large sensor, and/or a subject placed very close to the glass. Conversely, in a Close-Up, u is tiny and f is often longer, making shallow DoF effortless and deep DoF demanding.'
        },
        {
          id: 'dof-deep-focus-craft',
          difficulty: 'intermediate',
          title: 'Why Deep Focus Tests Craft',
          prompt: 'A large-DoF image (often a Wide Shot) is frequently seen as a stronger test of a director’s and cinematographer’s mastery than a shallow Medium Shot or Close-Up. Why? List the visual tools you must control instead of relying on blur.',
          hint: 'When everything is equally sharp, nothing shouts "look here" automatically — what else guides the human eye across a frame?',
          answer: 'Shallow DoF is the "easy" spotlight: blur automatically suppresses everything except the sharp subject. In deep focus, the eye is free to wander, so the director and cinematographer must choreograph attention intentionally using light & contrast, colour accents, movement, framing/leading lines, and actor blocking across depth planes.'
        },
        {
          id: 'dof-rack-vs-deep-staging',
          difficulty: 'intermediate',
          title: 'Rack Focus vs. Deep Staging in Depth',
          prompt: 'Imagine two characters (or a character and an important prop) at different distances from the camera. Outline two practical ways to play the same dramatic beat: (a) using a rack focus, and (b) holding deep focus without pulling focus. How does each feel different to the audience?',
          hint: 'Compare redirecting attention at an exact beat versus letting the audience choose where to look across two sharp planes.',
          answer: '(a) Rack focus forcefully redirects attention at an exact beat — acting like an in-camera cut that controls suspense and timing (ideal for reveals or reactions). (b) Deep focus preserves both elements simultaneously, letting the viewer feel the connection or irony between them and choose when to look across — guided by a glance, a step into light, or a line delivery.'
        },
        {
          id: 'dof-macro-apertures-tradeoffs',
          difficulty: 'intermediate',
          title: 'Macro Photography: f/11–f/32 & Its Side-Effects',
          prompt: 'Why do macro photographers routinely stop down to f/11–f/32 and beyond? What interconnected practical side-effects does that trigger (exposure/lighting, heat, ISO/noise, and optical sharpness)?',
          hint: 'Check what happens to the Airy disc (µm) vs. CoC readout when you stop down past f/11 on a smaller sensor, and think about how much light you lose every 2 stops.',
          answer: 'At macro proximity, subject distance (u²) is tiny, creating razor-thin DoF — stopping down is essential just to keep key subject details acceptably sharp. Side-effects cascade: (1) massive light loss requiring intense lighting (generating heat on delicate subjects) or flash; (2) higher ISO (benefiting from dual-native ISO cameras to manage noise); and (3) diffraction softening, where the Airy disc grows larger than CoC/pixel pitch and blurs fine textures even inside DoF.'
        },
        {
          id: 'dof-blurred-attention-tension',
          difficulty: 'advanced',
          title: 'Drawing Attention to the Out-of-Focus Frame',
          prompt: 'Usually we look at whatever is sharp. Can you think of a film scene (for example, Son of Saul) where a director/cinematographer shoots shallow DoF yet deliberately makes your attention crave the blurred part of the image? How would you design a shot like that to create tension?',
          hint: 'Think about sound, motion, colour, or human silhouettes happening just outside the focus plane while staying locked on a sharp foreground face.',
          answer: 'By holding shallow focus tightly on a character’s face while staging crucial action, movement, bright colour, or off-plane sound behind them (as in Son of Saul), the filmmaker forces the audience to strain past the sharp subject to decipher what is happening in the blur — generating unease, moral claustrophobia, and psychological tension without graphically showing everything.'
        },
        {
          id: 'dof-editing-reading-time',
          difficulty: 'advanced',
          title: 'Editing Rhythm: Deep WS vs. Shallow CU',
          prompt: 'Because the eye can wander across more legible details in a large-DoF Wide Shot, how does DoF influence editing pace and shot duration? Compare how long you need to hold a deep-focus WS versus a shallow-focus CU for the audience to "read" the image.',
          hint: 'Think about how quickly the brain processes a single sharp face versus scanning foreground, midground, and background relationships.',
          answer: 'A shallow-focus CU pre-filters information for the brain, so viewers grasp its meaning rapidly — allowing tighter cutting. A deep-focus WS packs multiple active planes into one frame, so the viewer needs more saccades and time to scan and decipher relationships. Cutting away too quickly from a deep WS leaves the image feeling rushed or unread; holding it longer turns the shot into an active discovery.'
        },
        {
          id: 'dof-coc-viewing-distance',
          difficulty: 'advanced',
          title: 'Display Size, Viewing Distance & CoC',
          prompt: 'Explain why "acceptable sharpness" (CoC) is not fixed inside the camera alone. How does the exact same shot behave differently on a smartphone screen held at arm’s length versus a cinema screen — and what does that mean for judging focus on set?',
          hint: 'Think about magnification and the angle the blur circle covers on your retina when you enlarge the image or sit closer to it.',
          answer: 'The sensor captures light identically regardless of playback. DoF only becomes real when the image is enlarged and viewed from a specific distance: a tiny blur circle that looks razor-sharp on a phone or small on-camera monitor can magnify into visibly soft focus on a giant cinema screen viewed from the front rows. That is why focus pullers use large calibrated monitors and peaking/magnification rather than trusting small thumbnails.'
        },
        {
          id: 'dof-anamorphic-feel',
          difficulty: 'advanced',
          title: 'Why Anamorphic "Feels" Shallower & VFX Blur',
          prompt: 'Toggle Anamorphic 2.0× on with the Night Sky & Stars backdrop (∞) and inspect out-of-focus highlights. Explain (a) why cinematographers experience shallower DoF on anamorphic lenses even though vertical DoF equals spherical f, and (b) why VFX must match "ellipses of confusion."',
          hint: 'Compare what spherical focal length matches the horizontal width of a 50mm 2× anamorphic lens, and look at the stretched oval shape of out-of-focus stars.',
          answer: '(a) A 2× anamorphic lens squeezes double the horizontal width onto the sensor, so DPs step up to longer focal lengths (e.g., 50mm instead of 25mm) for the same horizontal framing — that longer focal length is what narrows DoF. (b) Out-of-focus highlights stretch vertically into 2:1 oval "ellipses of confusion" on screen; adding circular CG defocus breaks realism immediately.'
        }
      ]
    },
    {
      id: 'colour-temp-studio',
      title: 'Colour Temp Studio',
      shortTitle: 'Colour Temp',
      status: 'live',
      toolUrl: '../tools/colour-temp-studio/',
      description: 'Match camera white balance to Kelvin sources, balance mixed tungsten and daylight, correct green spikes, and compare daylight vs. tungsten film stocks.',
      guideSummary: [
        'Match camera white balance (Kelvin) to the key light source so neutral grey cards read equal RGB.',
        'Understand why daylight film stock (5600K) and tungsten film stock (3200K) require 85B or 80A conversion filters.',
        'Use mired shifts (M = 1,000,000 / K) to calculate CTO/CTB lighting gels and solve mixed-light interiors.',
        'Correct green/magenta fluorescent & LED spikes and inspect both light and deep skin tones on the Vectorscope I-line.'
      ],
      references: [
        { term: 'Mired value', formula: 'M = 1,000,000 / K', note: '3200K = 313 mired; 5600K = 179 mired.' },
        { term: '85B warming filter', formula: '+131 mired (~2/3 stop loss)', note: 'Used on tungsten stock (3200K) shooting in daylight (5600K).' },
        { term: '80A cooling filter', formula: '−131 mired (~2 stops loss)', note: 'Used on daylight stock (5600K) shooting under tungsten (3200K).' },
        { term: 'CTO / CTB & CC gels', formula: 'Full CTO ≈ +131 · Full CTB ≈ −131', note: 'Plus/Minus Green adjusts the perpendicular tint axis.' }
      ],
      prompts: [
        {
          id: 'ct-neutralise-tungsten',
          difficulty: 'foundation',
          title: 'Neutralising a Tungsten Interior',
          prompt: 'Load the tungsten-on-daylight preset in Colour Temp Studio. Look at the 18% grey card and the subject’s skin tone, then dial the camera Kelvin — or click Pick WB and tap the grey card — until the grey card reads close to equal R, G, and B values. Note what Kelvin worked and why.',
          hint: 'When the image looks too orange, the camera expects cooler light than the lamp provides. Lower the camera Kelvin to match the lamp.',
          answer: 'At 3200K camera WB under a 3200K tungsten key, the grey card settles near neutral grey and the shirt reads white again. Setting WB higher than 3200K leaves a warm cast; setting it lower adds blue.'
        },
        {
          id: 'ct-tungsten-film-outside',
          difficulty: 'intermediate',
          title: 'Shooting Tungsten Film Outside',
          prompt: 'Switch to Compare Mode and inspect tungsten film stock (3200K) shooting a 5600K daylight exterior without a filter on A-Cam, versus adding an 85B filter on B-Cam. Explain why productions accept the light loss of an 85B filter.',
          hint: 'Check the mired difference between 5600K daylight (~179 mired) and 3200K tungsten stock (~313 mired).',
          answer: 'An 85B adds +131 mireds, shifting daylight right onto the stock’s 3200K balance. Even though it costs about 2/3 stop of exposure, correcting on set keeps skin tones natural and preserves shadow colour separation in the negative rather than forcing heavy lab timing later.'
        },
        {
          id: 'ct-mixed-daylight-practical',
          difficulty: 'advanced',
          title: 'Solving Mixed Daylight & Practical Light',
          prompt: 'Load the mixed interior scene (5600K window on the left, 3200K practical lamp on the right). Decide whether you would balance the camera to 5600K, 3200K, or split the difference at 4300K for a night-feel or natural day-interior look. Justify your choice.',
          hint: 'Notice how balancing to one source pushes the other source into complementary warmth or coolness.',
          answer: 'For a natural day interior, balancing to 5600K keeps the window crisp and lets the tungsten practical read softly warm. For a moody night look, balancing to 3200K makes the practical neutral and turns the window fill deep blue. Splitting around 4300K keeps both casts subtle when neither source should dominate.'
        },
        {
          id: 'ct-green-spikes-skin',
          difficulty: 'advanced',
          title: 'Green Spikes & Dual Skin Tones',
          prompt: 'Load the Dual Skin Tones scenario with a fluorescent green spike. Open Diagrams & Tables to inspect the Vectorscope, then use camera Tint (or a Minus Green gel in Scene Setup) to pull both subjects’ skin hues back onto the skin-tone line. Describe how the cast affected each model differently before correction.',
          hint: 'A green spike shifts both skin tones away from the dashed I-line toward green-yellow. Adding negative (magenta) Tint restores neutrality.',
          answer: 'Before correction, light skin shows a sickly pale-green cast across broad highlights while deep skin loses warmth and turns muted olive/grey in midtones. Applying Minus Green (or matching camera Tint) aligns the Vectorscope trace along the I-line and restores natural undertones on both models at once.'
        }
      ]
    }
  ]
};
