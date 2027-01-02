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
        guideSummary: [],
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
        guideSummary: [],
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
        guideSummary: [],
        references: [],
        prompts: mapPrompts(ppQuestions, '', 'Professional Practice')
      },
      {
        id: 'colour-science',
        title: 'Colour Science',
        shortTitle: 'Colour Science',
        status: 'live',
        toolUrl: '',
        description: 'CIE 1931, metamerism, colour gamuts, chroma subsampling, bit depth, LUTs, ACES scene-referred pipelines, sensitometry, and compression.',
        guideSummary: [],
        references: [],
        prompts: mapPrompts(csQuestions, '', 'Colour Science')
      }
    ]
  };
})();
