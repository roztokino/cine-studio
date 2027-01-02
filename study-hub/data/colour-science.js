/* Cine Studio — Colour Science Prompts (David Stump, ASC — Ch. 3 & Ch. 4)
 * Content: CC BY-NC-SA 4.0 · Code: MIT License (György László)
 * Loaded by study-hub/index.html (generic non-tool cinematography module).
 */
window.CS_DATA = window.CS_DATA || {};
(() => {
  const STUDY_QUESTIONS = [
    // ---- FOUNDATION (5) ----
    {
      id: 'cs-white-point-adaptation',
      module: 'Colour Science',
      difficulty: 'foundation',
      tags: ['Colour Science', 'WB', 'Colour Temperature', 'Human Perception', 'Film Stock'],
      title: 'Why a White Piece of Paper Looks White Under Candlelight — Until You Film It',
      prompt: 'Stump notes that if you hold a white sheet of paper under candlelight, tungsten, HMI, or daylight, "to a first approximation, we see the paper as white" — yet film (or a camera set to the wrong white balance) renders candlelight boldly orange. Why does your brain "lie" to you on set, and what does that mean when you judge colour by eye alone?',
      hint: 'Compare built-in context and human white-point adaptation with a camera\'s fixed RGB balance.',
      source: { label: 'David Stump, ASC, Digital Cinematography (2nd ed., 2022), Ch. 3, p. 45 & Ch. 4, pp. 67–68, 74' },
      modelAnswer: ''
    },
    {
      id: 'cs-additive-vs-subtractive',
      module: 'Colour Science',
      difficulty: 'foundation',
      tags: ['Colour Science', 'WB', 'Lighting', 'Filters', 'Film Stock'],
      title: 'Why Red + Green + Blue Makes White (and Why Art Class Told You Different)',
      prompt: 'In school we learned red, blue, and yellow are the primary colours — and Aristotle assumed blue and yellow glass "mixed" to make green light. Why do cameras, monitors, and projectors use additive RGB, while paint, print, and colour gels work subtractively (CMY)? Give one real on-set example where confusing the two would trip you up.',
      hint: 'Ask whether you are starting from darkness and adding light, or starting from white and absorbing/filtering wavelengths.',
      source: { label: 'David Stump, ASC, Digital Cinematography (2nd ed., 2022), Ch. 3, pp. 47–49 & Ch. 4, pp. 64–66' },
      modelAnswer: ''
    },
    {
      id: 'cs-memory-colors',
      module: 'Colour Science',
      difficulty: 'foundation',
      tags: ['Colour Science', 'Storytelling', 'Colour Grading', 'Human Perception', 'WB'],
      title: 'Memory Colours vs. Real Colours on Set',
      prompt: 'When people recall a beach day or a sunny park, they remember the sky as bluer and the grass as greener than it actually was — what Stump calls "memory colors." Why can\'t lighting a boardroom with blue party gels trick an audience the same way, and how do cinematographers tap into memory colours effectively?',
      hint: 'Notice that a memory colour needs context ("grass," not just "green") — and think about how our eyes reset the white point when a whole room is tinted.',
      source: { label: 'David Stump, ASC, Digital Cinematography (2nd ed., 2022), Ch. 4, pp. 67–68' },
      modelAnswer: ''
    },
    {
      id: 'cs-gamut-comparison',
      module: 'Colour Science',
      difficulty: 'foundation',
      tags: ['Colour Science', 'Colour Space', 'Monitors', 'Post-Production'],
      title: 'Colour Gamut: Why Your Monitor Can\'t Show Everything Your Eye Sees',
      prompt: 'Rec. 709 covers only 35.9% of the CIE visible spectrum, DCI-P3 covers 45.5%, and Rec. 2020 covers 75.8%. Stump points out that in The Ring, the film print\'s moody cyan cast turned bluish-grey on Rec. 709 TVs. What happens to a vivid colour when you move an image into a smaller gamut, and why does that matter before you lock a show\'s palette with production design?',
      hint: 'Picture a triangle inside the horseshoe diagram — what happens to any colour sitting outside that triangle when converted?',
      source: { label: 'David Stump, ASC, Digital Cinematography (2nd ed., 2022), Ch. 3, pp. 48–50 & Ch. 4, p. 98' },
      modelAnswer: ''
    },
    {
      id: 'cs-bit-depth-banding',
      module: 'Colour Science',
      difficulty: 'foundation',
      tags: ['Colour Science', 'Bit Depth', 'Exposure', 'Post-Production', 'On-Set Workflow'],
      title: 'Why "8-Bit vs. 10-Bit" Shows Up in Smooth Skies',
      prompt: 'An 8-bit image holds 256 steps per channel, while a 10-bit image holds 1,024. Why do clean, soft gradients (like a twilight sky or a lit studio backdrop) break into visible stair-step banding in lower bit depths — and why does the problem get worse the moment you start pushing contrast in colour grading?',
      hint: 'Think about how many steps are available between two close shades of blue, and what happens when grading stretches those steps further apart.',
      source: { label: 'David Stump, ASC, Digital Cinematography (2nd ed., 2022), Ch. 4, pp. 87–88' },
      modelAnswer: ''
    },

    // ---- INTERMEDIATE (5) ----
    {
      id: 'cs-metamerism-mixed-leds',
      module: 'Colour Science',
      difficulty: 'intermediate',
      tags: ['Colour Science', 'WB', 'Colour Temperature', 'Mixed Lighting', 'Fluorescent / Green Spike', 'Skin Tones'],
      title: 'Metamerism: Two "White" Lights That Don\'t Match on Camera',
      prompt: 'A Kino Flo fluorescent and a tungsten 10K can both look "white" to your eyes, and two LED fixtures can claim the exact same Kelvin rating yet still shift skin tones differently on camera. Using metamerism and spectral power distribution (SPD), explain why Kelvin alone isn\'t enough to trust a light source — and why the industry now asks manufacturers for SPD curves measured in 5 nm increments or less.',
      hint: 'Human cones boil the whole spectrum down into just three broad signals — digital camera sensors slice that spectrum differently.',
      source: { label: 'David Stump, ASC, Digital Cinematography (2nd ed., 2022), Ch. 3, pp. 45–46 & Ch. 4, p. 65' },
      modelAnswer: ''
    },
    {
      id: 'cs-chroma-subsampling-vfx',
      module: 'Colour Science',
      difficulty: 'intermediate',
      tags: ['Colour Science', 'Chroma Subsampling', 'VFX', 'Post-Production', 'Budget'],
      title: 'Chroma Subsampling (4:4:4 vs. 4:2:2 vs. 4:2:0) & Invisible VFX',
      prompt: 'Human vision is far more sensitive to brightness (Y\') than to colour detail (Cb/Cr), which is why broadcast TV and compressed cameras throw away half or three-quarters of the colour resolution. Stump warns that even "quiet" dramas rely on invisible VFX (wire removals, cleanups, sky replacements). When does 4:2:0 or 4:2:2 hold up fine, and when does it ruin a shot beyond repair?',
      hint: 'Look at what happens to matte edges on blue/green screens when red and blue colour channels have half the horizontal (or vertical) resolution of green/luma.',
      source: { label: 'David Stump, ASC, Digital Cinematography (2nd ed., 2022), Ch. 3, pp. 52–55' },
      modelAnswer: ''
    },
    {
      id: 'cs-nyquist-oversampling-resolution',
      module: 'Colour Science',
      difficulty: 'intermediate',
      tags: ['Colour Science', 'Resolution', 'MTF & Sharpness', 'Post-Production', 'Sensors'],
      title: 'Why Two "Identical" 2K Images Can Look Completely Different',
      prompt: 'Stump asks: "A 2K image is a 2K image, right? Depends." He compares scanning film at 1,714 pixels and up-rezzing to 1,828 versus scanning at 4K and downsampling to 2K — and points out that pixel count does not equal sharpness. Explain why oversampling improves a final 2K image, and what MTF (modulation transfer function) tells you that megapixels alone cannot.',
      hint: 'Think about Nyquist sampling, aliasing (moiré / basket-weave patterns moving in motion), and how contrast at mid-frequencies shapes perceived sharpness.',
      source: { label: 'David Stump, ASC, Digital Cinematography (2nd ed., 2022), Ch. 4, pp. 86, 88–89' },
      modelAnswer: ''
    },
    {
      id: 'cs-1d-vs-3d-lut',
      module: 'Colour Science',
      difficulty: 'intermediate',
      tags: ['Colour Science', 'LUTs', 'Colour Grading', 'Post-Production', 'Data & DIT'],
      title: '1D LUT vs. 3D LUT: What Each Can — and Cannot — Do',
      prompt: 'Technicolor\'s Joshua Pines says: "Something you can never do with a 1D LUT is saturation." Why can a 1D LUT only adjust a single channel independently (like making blue cooler), while a 3D LUT (an "interpolated lattice deformation") can emulate two-strip Technicolor or a Kodak print stock — and why do colourists warn that clipping inside a LUT (e.g. 935 + 90 = 1023) is permanent?',
      hint: 'In a 3D LUT, the output of Red depends on all three inputs (R, G, and B) — and check what happens when a code value hits the ceiling of a 10-bit integer scale.',
      source: { label: 'David Stump, ASC, Digital Cinematography (2nd ed., 2022), Ch. 4, pp. 91–94' },
      modelAnswer: ''
    },
    {
      id: 'cs-raw-vs-baked-look',
      module: 'Colour Science',
      difficulty: 'intermediate',
      tags: ['Colour Science', 'Data & DIT', 'LUTs', 'Storytelling', 'On-Set Workflow', 'Post-Production'],
      title: 'Shooting Log/RAW vs. Protecting the DP\'s Look on Set',
      prompt: 'DP Sean Fairburn warns: "The colorist doesn\'t know that the teal dress was actually teal... I am the guardian over this image." Meanwhile, modern digital sensors shoot log/RAW specifically to avoid baking a look in prematurely. How do tools like CDLs, show LUTs, and on-set look management solve this tension — and what goes wrong when an editor cuts months of uncorrected, uncalibrated dailies?',
      hint: 'Separate changing the recorded original pixels from attaching repeatable metadata so directors, editors, and VFX artists don\'t fall in love with the wrong temporary look.',
      source: { label: 'David Stump, ASC, Digital Cinematography (2nd ed., 2022), Ch. 3, pp. 57, 59 & Ch. 4, pp. 96, 99–100' },
      modelAnswer: ''
    },

    // ---- ADVANCED (5) ----
    {
      id: 'cs-scene-vs-display-referred-aces',
      module: 'Colour Science',
      difficulty: 'advanced',
      tags: ['Colour Science', 'ACES', 'Colour Space', 'Data & DIT', 'VFX', 'Post-Production'],
      title: 'Display-Referred vs. Scene-Referred: Why ACES Flips the Pipeline',
      prompt: 'Historically, images were display-referred (built around the limits of one CRT, monitor, or print stock). ACES flips this to scene-referred linear light (16-bit half-float, >30 stops, encompassing the entire visible spectrum). Explain how the IDT → ACES → LMT → RRT + ODT chain solves multi-camera matching and future-proof archiving — and why looking at raw linear ACES data without an RRT/ODT looks wrong.',
      hint: 'Compare the intermediate storage role of film negative to ACES, and trace where each device-specific assumption enters (camera input via IDT) and leaves (display output via RRT/ODT).',
      source: { label: 'David Stump, ASC, Digital Cinematography (2nd ed., 2022), Ch. 3, pp. 55–60' },
      modelAnswer: ''
    },
    {
      id: 'cs-concatenated-transform-errors',
      module: 'Colour Science',
      difficulty: 'advanced',
      tags: ['Colour Science', 'Colour Space', 'ACES', 'Compression', 'Post-Production'],
      title: '"Error Correction" vs. "Error Masking" in Colour Space Transforms',
      prompt: 'Stump writes: "By re-sampling to any other color space, especially a smaller space, you can concatenate (link together) errors into your data that then cannot be reversed." When a facility converts footage from camera gamut → Rec. 709 for grading → XYZ for cinema, why can\'t you simply convert back to a wide gamut later and restore the lost colour? Why does Stump call heavy post fixes "error masking" rather than error correction?',
      hint: 'Think of compressing a large room into a small box and discarding whatever doesn\'t fit — opening a bigger box later won\'t recreate what was clipped or rounded away.',
      source: { label: 'David Stump, ASC, Digital Cinematography (2nd ed., 2022), Ch. 3, pp. 52, 56 & Ch. 4, pp. 95–97' },
      modelAnswer: ''
    },
    {
      id: 'cs-sensitometry-jones-diagram',
      module: 'Colour Science',
      difficulty: 'advanced',
      tags: ['Colour Science', 'Film Stock', 'Exposure', 'Contrast & Dynamic Range', 'Post-Production'],
      title: 'Reading a Film\'s Tone Reproduction: Shoulder, Toe & The Jones Diagram',
      prompt: 'Camera negative film has a gentle gamma (~0.6), whereas print stock has a steep gamma (~2.6) — and their toe/shoulder roles flip (bright clouds sit in the shoulder of negative but become highlights in the toe of print). Using the Jones diagram logic, explain how changing a printer light by +3 points slides the exposure curve quantitatively — and why Curtis Clark calls that toe/shoulder roll-off "the film look" compared to hard video clipping.',
      hint: 'Track how moving the negative curve along the fixed print curve shifts where highlights and shadows land on the steep S-curve.',
      source: { label: 'David Stump, ASC, Digital Cinematography (2nd ed., 2022), Ch. 4, pp. 82–85' },
      modelAnswer: ''
    },
    {
      id: 'cs-linear-log-powerlaw',
      module: 'Colour Science',
      difficulty: 'advanced',
      tags: ['Colour Science', 'Log & Linear', 'Bit Depth', 'VFX', 'Film Stock', 'Colour Space'],
      title: 'Linear vs. Log vs. Power-Law: Choosing the Right Encoding for the Job',
      prompt: 'Stump cautions that the industry casually says "linear" to mean two very different things. Compare scene-linear (photon-proportional, preferred by VFX/CGI), logarithmic (Cineon / film density, where Kodak fit dynamic range into 10 bits instead of 12–16), and power-law (Rec. 709 / CRT gamma ~0.4). What breaks if you treat a 10-bit log file as scene-linear inside a compositing pipeline or use integer math instead of floating point?',
      hint: 'Check what happens to a one-stop exposure increase (doubling photons vs. fixed log increment) and why rounding errors in integer calculations create visible banding.',
      source: { label: 'David Stump, ASC, Digital Cinematography (2nd ed., 2022), Ch. 4, pp. 80, 87–88' },
      modelAnswer: ''
    },
    {
      id: 'cs-compression-timing-and-primaries',
      module: 'Colour Science',
      difficulty: 'advanced',
      tags: ['Colour Science', 'Compression', 'Data & DIT', 'Post-Production', 'Colour Space', 'Skin Tones'],
      title: 'When Compression Actually Belongs in the Pipeline — and Display Primaries',
      prompt: 'Glenn Kennel observes that compression is "a good enabler and cost reducer on the distribution side, just not a good thing up front." Using Stump\'s StEM example (6K 16-bit → 4K → 1K 10-bit proxies → 12-bit XYZ) and Texas Instruments\' P7 seven-primary experiment (geraniums, green grass, and warm skin tones), analyze how hidden workflow truncation and display primary choices (Xenon P3 vs. laser) silently constrain what a cinematographer can preserve all the way to the screen.',
      hint: 'Notice that compression happens both via codecs (10:1 lossy) and via pipeline bottlenecks (e.g. passing 12-bit data through a 10-bit display path) — and consider why yellow skin tones struggle when forced to rely only on bright red + green primaries.',
      source: { label: 'David Stump, ASC, Digital Cinematography (2nd ed., 2022), Ch. 3, pp. 60–61 & Ch. 4, pp. 90, 95, 97–98' },
      modelAnswer: ''
    }
  ];

  Object.assign(window.CS_DATA, { STUDY_QUESTIONS });
})();
