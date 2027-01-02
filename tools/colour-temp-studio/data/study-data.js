/* Colour Temp Studio — Practice Prompts (Single Source of Truth)
 * Content: CC BY-NC-SA 4.0 · Code: MIT License (György László)
 * Loaded by both tools/colour-temp-studio/index.html and study-hub/index.html.
 */
window.CT_DATA = window.CT_DATA || {};
(() => {
  const STUDY_QUESTIONS = [
    {
      id: 'ct-neutralise-tungsten',
      module: 'WB',
      tags: ['WB', 'Colour Temperature', 'Kelvin', 'Tungsten', 'Daylight', 'Medium Grey', 'Skin Tones'],
      difficulty: 'foundation',
      topic: 'wb',
      title: 'Neutralising a Tungsten Interior',
      prompt: 'Load the tungsten-on-daylight preset in Colour Temp Studio. Look at the 18% grey card and the subject’s skin tone, then dial the camera Kelvin — or click Pick WB and tap the grey card — until the grey card reads close to equal R, G, and B values. Note what Kelvin worked and why.',
      demo: 'orange-cast',
      demoLabel: 'Show in Window: Load Prompt 1 ↓',
      hint: 'When the image looks too orange, the camera expects cooler light than the lamp provides. Lower the camera Kelvin to match the lamp.',
      modelAnswer: 'At 3200K camera WB under a 3200K tungsten key, the grey card settles near neutral grey and the shirt reads white again. Setting WB higher than 3200K leaves a warm cast; setting it lower adds blue.'
    },
    {
      id: 'ct-tungsten-film-outside',
      module: 'WB',
      tags: ['WB', 'Colour Temperature', 'Film Stock', 'Filters', 'Mired', 'Tungsten', 'Daylight', 'Skin Tones', 'Exposure'],
      difficulty: 'intermediate',
      topic: 'film',
      title: 'Shooting Tungsten Film Outside',
      prompt: 'Switch to Split View and inspect tungsten film stock (3200K) shooting a 5600K daylight exterior without a filter on A-Cam, versus adding an 85B filter on B-Cam. Explain why productions accept the light loss of an 85B filter.',
      demo: 'compare-85b',
      demoLabel: 'Show in Window: Compare Unfiltered vs. 85B ↓',
      hint: 'Check the mired difference between 5600K daylight (~179 mired) and 3200K tungsten stock (~313 mired).',
      modelAnswer: 'An 85B adds +131 mireds, shifting daylight right onto the stock’s 3200K balance. Even though it costs about 2/3 stop of exposure, correcting on set keeps skin tones natural and preserves shadow colour separation in the negative rather than forcing heavy lab timing later.'
    },
    {
      id: 'ct-mixed-daylight-practical',
      module: 'WB',
      tags: ['WB', 'Colour Temperature', 'Mixed Lighting', 'Kelvin', 'Daylight', 'Tungsten'],
      difficulty: 'advanced',
      topic: 'mixed',
      title: 'Solving Mixed Daylight & Practical Light',
      prompt: 'Load the mixed interior scene (5600K window on the left, 3200K practical lamp on the right). Decide whether you would balance the camera to 5600K, 3200K, or split the difference at 4300K for a night-feel or natural day-interior look. Justify your choice.',
      demo: 'mixed-interior',
      demoLabel: 'Show in Window: Load Mixed Interior ↓',
      hint: 'Notice how balancing to one source pushes the other source into complementary warmth or coolness.',
      modelAnswer: 'For a natural day interior, balancing to 5600K keeps the window crisp and lets the tungsten practical read softly warm. For a moody night look, balancing to 3200K makes the practical neutral and turns the window fill deep blue. Splitting around 4300K keeps both casts subtle when neither source should dominate.'
    },
    {
      id: 'ct-green-spikes-skin',
      module: 'WB',
      tags: ['WB', 'Mixed Lighting', 'Fluorescent / Green Spike', 'Skin Tones', 'Vectorscope', 'Filters'],
      difficulty: 'advanced',
      topic: 'mixed',
      title: 'Green Spikes & Dual Skin Tones',
      prompt: 'Load the Dual Skin Tones scenario with a fluorescent green spike. Open Diagrams & Tables to inspect the Vectorscope, then use camera Tint (or a Minus Green gel in Scene Setup) to pull both subjects’ skin hues back onto the skin-tone line. Describe how the cast affected each model differently before correction.',
      demo: 'skin-tone-dual',
      demoLabel: 'Show in Window: Dual Skin Tones + Green Spike ↓',
      hint: 'A green spike shifts both skin tones away from the dashed I-line toward green-yellow. Adding negative (magenta) Tint restores neutrality.',
      modelAnswer: 'Before correction, light skin shows a sickly pale-green cast across broad highlights while deep skin loses warmth and turns muted olive/grey in midtones. Applying Minus Green (or matching camera Tint) aligns the Vectorscope trace along the I-line and restores natural undertones on both models at once.'
    }
  ];

  Object.assign(window.CT_DATA, { STUDY_QUESTIONS });
})();
