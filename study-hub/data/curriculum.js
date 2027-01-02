/* Cine Studio — Central Curriculum Registry (curriculum.js)
 * Prompts are sourced directly from each studio's own data/study-data.js
 * (single source of truth — no duplicated question text).
 */
(() => {
  const normalizeSources = (q) => {
    const raw = Array.isArray(q.sources) ? q.sources : (q.source ? [q.source] : []);
    return raw
      .map((s) => (typeof s === 'string' ? { label: s.trim() } : { label: String((s && s.label) || '').trim(), url: (s && s.url) || '' }))
      .filter((s) => s.label.length > 0);
  };

  const mapPrompts = (list, idPrefix = '', defaultModule = '') => (list || []).map((q) => ({
    id: idPrefix && !String(q.id).startsWith(idPrefix) ? `${idPrefix}${q.id}` : q.id,
    sourceId: q.id,
    module: q.module || defaultModule,
    difficulty: q.difficulty || 'foundation',
    tags: Array.isArray(q.tags) ? q.tags.slice() : (defaultModule ? [defaultModule] : []),
    sources: normalizeSources(q),
    title: q.title,
    prompt: q.prompt,
    hint: q.hint || '',
    answer: q.answer || q.modelAnswer || ''
  }));

  const dofQuestions = (window.DOF_DATA && window.DOF_DATA.STUDY_QUESTIONS) || [];
  const ctQuestions = (window.CT_DATA && window.CT_DATA.STUDY_QUESTIONS) || [];
  const ppQuestions = (window.PP_DATA && window.PP_DATA.STUDY_QUESTIONS) || [];
  const csQuestions = (window.CS_DATA && window.CS_DATA.STUDY_QUESTIONS) || [];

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
        prompts: mapPrompts(dofQuestions, 'dof-', 'DOF')
      },
      {
        id: 'colour-temp-studio',
        title: 'Colour Temp Studio',
        shortTitle: 'Colour Temp',
        status: 'live',
        toolUrl: '../tools/colour-temp-studio/',
        description: 'Match camera white balance to Kelvin sources, balance mixed tungsten and daylight, and compare daylight vs. tungsten film stocks with Wratten filters.',
        guideSummary: [
          'Match camera white balance (Kelvin) to the key light source so neutral grey cards read equal RGB.',
          'Understand why daylight film stock (5600K) and tungsten film stock (3200K) require 85B or 80A conversion filters.',
          'Use mired shifts (M = 1,000,000 / K) to calculate conversion filters and solve mixed-light interiors.',
          'Compare how warm and cool casts affect both light and deep skin tones on the Vectorscope I-line.'
        ],
        references: [
          { term: 'Mired value', formula: 'M = 1,000,000 / K', note: '3200K = 313 mired; 5600K = 179 mired.' },
          { term: '85B warming filter', formula: '+131 mired (~2/3 stop loss)', note: 'Used on tungsten stock (3200K) shooting in daylight (5600K).' },
          { term: '80A cooling filter', formula: '−131 mired (~2 stops loss)', note: 'Used on daylight stock (5600K) shooting under tungsten (3200K).' },
          { term: 'CTO / CTB & Wratten shifts', formula: 'Full CTO ≈ +131 · Full CTB ≈ −131', note: 'Mired values add linearly across filters and sources.' }
        ],
        prompts: mapPrompts(ctQuestions, '', 'WB')
      },
      {
        id: 'professional-practice',
        title: 'Professional Practice',
        shortTitle: 'Professional Practice',
        status: 'live',
        toolUrl: '',
        description: 'On-set workflow, scheduling, anticipation, slating, camera notes, focus pulling craft, and protecting equipment for entry-level camera crew.',
        guideSummary: [
          'Understand how the shooting schedule works as a "house of cards" and why anticipating shot changes matters as much as technical skill.',
          'Build reliable habits for slating, camera report sheets, and handling last-minute "shoot the rehearsal" calls.',
          'Apply practical focus-pulling judgement: non-linear focus rings, optical workarounds (diopters, split-field, tilt-shift), and peaking vs. watching actors.',
          'Protect the camera and crew safely without creating new hazards (heat inside rain bags, live airbags, rigging checks).'
        ],
        references: [
          { term: 'Schedule & Call Sheet', formula: 'Hoser, Section 2a (p. 22)', note: 'Flag complex lighting or rigging setups early so the schedule stays realistic.' },
          { term: 'Focus Ring Non-Linearity', formula: 'Hoser, Section 2b (pp. 39, 43)', note: 'Close-range marks are spaced far wider on the barrel than distant marks.' },
          { term: 'Slating & End Boards', formula: 'Hoser, Section 2b (pp. 43–45)', note: 'Mark P/U for pick-ups; hold end boards upside down to signal tail slates.' },
          { term: 'Equipment Protection', formula: 'Hoser, Section 2a (pp. 34–36)', note: 'Vent rain bags against overheating; have the Key Grip verify vehicle/overhead rigging.' }
        ],
        prompts: mapPrompts(ppQuestions, '', 'Professional Practice')
      },
      {
        id: 'colour-science',
        title: 'Colour Science',
        shortTitle: 'Colour Science',
        status: 'live',
        toolUrl: '',
        description: 'CIE 1931, metamerism, colour gamuts, chroma subsampling, bit depth, LUTs, ACES scene-referred pipelines, sensitometry, and compression.',
        guideSummary: [
          'Distinguish human perception (white-point adaptation, memory colours, metamerism) from camera RGB encoding.',
          'Compare additive RGB and subtractive CMY systems, and understand gamut clipping from Rec. 709 to DCI-P3 and Rec. 2020.',
          'Evaluate technical trade-offs: 4:4:4 vs. 4:2:2 vs. 4:2:0 subsampling, Nyquist oversampling, MTF, and 1D vs. 3D LUTs.',
          'Understand ACES scene-referred linear workflows, film sensitometry (gamma, toe/shoulder, Jones diagram), and why compression belongs late in the pipeline.'
        ],
        references: [
          { term: 'CIE Gamut Coverage', formula: 'Rec. 709: 35.9% · P3: 45.5% · Rec. 2020: 75.8%', note: 'Converting to a smaller gamut clips or shifts saturated colours.' },
          { term: 'ACES Signal Path', formula: 'IDT → ACES → LMT → RRT + ODT', note: '16-bit half-float scene-linear (>30 stops) encompassing the visible locus.' },
          { term: 'Film Gamma', formula: 'Negative ≈ 0.6 · Print ≈ 2.6', note: 'Printer lights shift exposure along the Jones diagram in 0.025 log steps.' },
          { term: '1D vs. 3D LUTs', formula: '1D: per-channel · 3D: RGB cube interpolation', note: 'Only 3D LUTs can alter saturation or emulate cross-channel print stocks.' }
        ],
        prompts: mapPrompts(csQuestions, '', 'Colour Science')
      }
    ]
  };
})();
