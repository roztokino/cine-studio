/* Depth of Field Studio — Sensors, Apertures & Scene Presets (CC BY-NC-SA 4.0 / MIT) */
window.DOF_DATA = window.DOF_DATA || {};
(() => {
  const SENSORS = [
    { id: 'imax65', short: '65mm',  name: 'Alexa 65 Open Gate',       w: 54.12, h: 25.58, cat: 'Cinema',     col: '#ef4444' },
    { id: 'mf',     short: 'MF',    name: 'Medium Format (44×33)',    w: 43.8,  h: 32.9,  cat: 'Photo',      col: '#f97316' },
    { id: 'lf',     short: 'LF',    name: 'ARRI Alexa LF Open Gate',  w: 36.7,  h: 25.54, cat: 'Cinema',     col: '#f59e0b' },
    { id: 'ff',     short: 'FF',    name: 'Full Frame / VistaVision', w: 36.0,  h: 24.0,  cat: 'Photo/Cine', col: '#2563eb' },
    { id: 's35',    short: 'S35',   name: 'Super 35 (4-Perf)',        w: 24.89, h: 18.66, cat: 'Cinema',     col: '#0ea5e9' },
    { id: 'apsc',   short: 'APS-C', name: 'APS-C (1.5×)',             w: 23.5,  h: 15.6,  cat: 'Photo',      col: '#14b8a6' },
    { id: 'mft',    short: 'MFT',   name: 'Micro Four Thirds (2×)',   w: 17.3,  h: 13.0,  cat: 'Photo/Cine', col: '#10b981' },
    { id: 'inch1',  short: '1"',    name: '1-inch / Compact Cine',    w: 13.2,  h: 8.8,   cat: 'Compact',    col: '#8b5cf6' },
    { id: 's16',    short: 'S16',   name: 'Super 16mm Film',          w: 12.52, h: 7.41,  cat: 'Cinema',     col: '#ec4899' },
    { id: 'phone',  short: 'Phone', name: 'Smartphone 1/1.28"',       w: 9.8,   h: 7.3,   cat: 'Mobile',     col: '#64748b' },
  ];

  const APERTURES = [
    1.0, 1.1, 1.2, 1.4, 1.6, 1.8, 2.0, 2.2, 2.5, 2.8,
    3.2, 3.5, 4.0, 4.5, 5.0, 5.6, 6.3, 7.1, 8.0, 9.0,
    10, 11, 13, 14, 16, 18, 20, 22, 25, 29, 32
  ];
  const QUICK_APERTURES = [1.4, 2.0, 2.8, 4.0, 5.6, 8.0, 11, 16, 22];
  const QUICK_FOCALS = [10, 14, 18, 24, 35, 50, 85, 135, 200];

  const PRESETS = [
    {
      id: 'avenue', label: 'City Avenue', sensor: 'ff', focal: 35, ap: 2.8, focus: 1.5, hero: 1.5, fg: 1.2, bg: 6.0,
      fgX: 0.52, heroX: 0.14, bgX: -1.55,
      lighting: 'daylight', fgType: 'linepair', subjectType: 'female', bgType: 'figure', hfPattern: 'off', ana: false, squeeze: 2.0,
      lesson: 'Stepped buildings (low front to tall towers) and receding cars with small circular headlights make distance and DoF falloff easy to read without clutter.'
    },
    {
      id: 'anamorphic', label: 'Anamorphic 2×', sensor: 's35', focal: 50, ap: 2.0, focus: 3.2, hero: 3.2, fg: 1.35, bg: 18.0,
      lighting: 'golden', fgType: 'clapper', subjectType: 'female', bgType: 'figure', hfPattern: 'stars', ana: true, squeeze: 2.0,
      lesson: 'Starfield pinpoints and car headlights stretch into tall 2:1 oval bokeh with subtle cyan streaks while the 50 mm vertical DoF stays intact.'
    },
    {
      id: 'stars', label: 'Night Sky & Cars (∞)', sensor: 'ff', focal: 35, ap: 1.4, focus: 10000, hero: 3.5, fg: 1.4, bg: 18.0,
      lighting: 'golden', fgType: 'clapper', subjectType: 'male', bgType: 'figure', infBg: 'stars', hfPattern: 'stars', ana: false, squeeze: 2.0,
      lesson: 'Focused at ∞, the multi-ray coloured stars snap razor sharp while the foreground clapperboard and portrait soften. Try dragging focus back to H!'
    },
    {
      id: 'chart', label: 'Resolution Chart', sensor: 's35', focal: 50, ap: 2.0, focus: 2.8, hero: 2.8, fg: 1.25, bg: 14.0,
      lighting: 'studio', fgType: 'linepair', subjectType: 'chart', bgType: 'linepair', infBg: 'siemens', hfPattern: 'lines', ana: false, squeeze: 2.0,
      lesson: 'Large Siemens stars and wide vertical/horizontal line-pair targets at FG, Subject, BG, and ∞ isolate optical sharpness and f/16–f/22 diffraction softening.'
    },
    {
      id: 'portrait_m', label: 'Skater Portrait', sensor: 'ff', focal: 85, ap: 1.4, focus: 3.0, hero: 3.0, fg: 1.3, bg: 16.0,
      lighting: 'golden', fgType: 'none', subjectType: 'male', bgType: 'bokehwall', hfPattern: 'off', ana: false, squeeze: 2.0,
      lesson: 'Swept hair strands, eye catchlights, overshirt seams, tee stripes, and the skateboard’s deck graphic, trucks, and wheels stand out against point-sized Bokeh Light Wall dots.'
    },
    {
      id: 'rack', label: 'Rack Focus', sensor: 's35', focal: 75, ap: 2.0, focus: 1.35, hero: 3.8, fg: 1.35, bg: 18.0,
      lighting: 'golden', fgType: 'clapper', subjectType: 'female', bgType: 'figure', hfPattern: 'off', ana: false, squeeze: 2.0, autoRack: true,
      lesson: 'Click “⇄ Pull” in Scene Distances & Rack Focus (or double-click anywhere on the image) to sweep sharpness smoothly between the foreground clapperboard and the hero portrait.'
    },
    {
      id: 'landscape', label: 'Hyperfocal', sensor: 'ff', focal: 24, ap: 11, focus: 'hyperfocal', hero: 4.0, fg: 1.35, bg: 28.0,
      lighting: 'daylight', fgType: 'linepair', subjectType: 'bust', bgType: 'figure', hfPattern: 'off', ana: false, squeeze: 2.0,
      lesson: 'Focusing at H keeps everything from H/2 straight through the distant city towers and horizon acceptably sharp.'
    },
    {
      id: 'diffraction', label: 'Diffraction Limit', sensor: 'mft', focal: 25, ap: 22, focus: 3.5, hero: 3.5, fg: 1.4, bg: 16.0,
      lighting: 'studio', fgType: 'clapper', subjectType: 'chart', bgType: 'figure', hfPattern: 'lines', ana: false, squeeze: 2.0,
      lesson: 'At f/22 on Micro Four Thirds, the Airy disc exceeds CoC — watch the finest stripes on the line-pair charts soften across the frame.'
    }
  ];

  Object.assign(window.DOF_DATA, { SENSORS, APERTURES, QUICK_APERTURES, QUICK_FOCALS, PRESETS });
})();
