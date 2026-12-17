/* ─── PUBLIC "BEST-OF PEEK" TEASER CATALOG (SAFE FOR ANONYMOUS BROWSERS) ───
   8 cherry-picked interactive sampler notebooks (with Diagrams + Zero-Jargon Everyday
   Stories + Flip Flashcards + Step-by-Step Hint Unlocker + Mistake Busters)
   so EVERY visiting student enjoys crystal-clear easy learning right away,
   while all 50 complete multi-page Board solutions stay protected behind Student Login IDs. */

export const PUBLIC_PEEK_NOTES = [
  {
    id: 'c12-chem-org-roadmap',
    isPreview: true,
    klass: 'Class 12',
    subject: 'Chemistry',
    chapter: 'Entire Organic Chemistry Master Road-Map (Compound-to-All)',
    subtitle: 'Free Best-Of Preview · +1C / −1C Ladders, Diazonium Hub & Unknown A/B/C Cracking',
    tag: '✨ Best-Of Preview · 1 of 50 Chapters',
    boardWeight: 'CBSE / HPBOSE Weightage: Unifies 100% Organic Conversions & 5-Mark Unknown Problems',
    markingCues: [
      'Always count Carbons FIRST: Same C → Functional Swap · +1C → KCN / Grignard · ×2C → Wurtz · −1C → Hofmann Bromamide!',
    ],
    author: 'Surinder Sir',
    diagramKey: 'organic-highway',
    diagramCaption: 'Complete Aliphatic ↔ Diazonium ↔ Aromatic Organic Synthesis Superhighway',
    analogy: 'Think of Haloalkane (R−X) & Diazonium Salt (Ar−N₂⁺Cl⁻) as Central Metro Interchanges — step inside either station and EVERY organic compound is 1–2 stops away!',
    story:
      'Stop cramming 150 separate Organic arrows! Imagine travelling across Delhi Metro: instead of building 500 direct highways between every colony, just hop onto Haloalkane/Nitrile Station (Aliphatic) or Ice-Cold Diazonium Station (Aromatic at 0–5°C), then step out into ANY functional group in 2 hops!',
    mnemonic:
      '+1C = alc. KCN (Carbon-Up!)  |  ×2C = Wurtz Na/dry ether  |  −1C = Hofmann Br₂ + 4NaOH (Drop C=O cleanly as Carbonate!)',
    flashcards: [
      { q: 'Swap 1° Alcohol R−OH → R−CH₂NH₂ (+1 Carbon Up!) in 3 steps:', hint: 'Replace −OH with −Cl, insert −CN, then reduce!', a: 'R−OH —(SOCl₂)→ R−Cl —(alc. KCN)→ R−CN —(H₂/Ni or LiAlH₄)→ R−CH₂NH₂!' },
      { q: 'Which cold temperature turns Aniline smoothly into stable Diazonium Salt?', hint: 'Too warm melts it immediately into Phenol + N₂↑!', a: 'NaNO₂ + HCl strictly at 273–278 K (0–5°C Ice Bath)!' },
      { q: 'Convert Benzamide (Ph−CONH₂) down 1 Carbon cleanly to Aniline:', hint: 'Famous −1 Carbon Amide chop!', a: 'Br₂ + 4 NaOH (Hofmann Bromamide Degradation)!' },
    ],
    mistakes: [
      { wrong: 'Using AgCN expecting Cyanide (+1C R−CN) from Haloalkane', fix: 'Ionic KCN attaches at Carbon giving Cyanide R−CN; covalent AgCN forces Nitrogen attack giving foul Isocyanide R−NC!' },
    ],
    labId: 'organic',
    pages: [
      {
        heading: '1. Carbon-Counter Navigation Rules (Opening Hook + Interactive Solve)',
        body: [
          'CARBON UP (+1C Ladder): R−OH —(SOCl₂)→ R−Cl —(alc. KCN)→ R−CN. From R−CN jump ANYWHERE: +H₃O⁺ → Acid; +H₂/Ni → 1° Amine; +SnCl₂/HCl → Aldehyde...',
        ],
        solved: {
          q: 'Sample Walkthrough: Convert Methane (CH₄) into Ethanoic Acid (CH₃COOH) (+1C climb!).',
          steps: [
            'Step 1 (Functional Door): Replace one H using Cl₂ / hν (Sunlight) → Chloromethane (CH₃Cl).',
            'Step 2 (+1 Carbon Climb): Heat with alc. KCN (NOT AgCN!) → Ethanenitrile (CH₃CN).',
            'Step 3 (Final Target): Complete acid hydrolysis H₃O⁺ Δ turns −C≡N cleanly into CH₃COOH!',
          ],
          a: 'CH₄ —(Cl₂/hν)→ CH₃Cl —(alc. KCN)→ CH₃CN —(H⁺/H₂O, Δ)→ CH₃COOH (3 crisp Board steps!).',
        },
        formula: 'KCN → R−CN (+1C) · Wurtz Na/ether → ×2C · Hofmann Br₂/4NaOH → −1C Amine',
      },
    ],
  },
  {
    id: 'c10-math-trigap',
    isPreview: true,
    klass: 'Class 10',
    subject: 'Maths',
    chapter: 'Trigonometry & Right-Triangle Speed Shortcuts (Surinder Sir Special)',
    subtitle: 'Free Best-Of Preview · 7-24-25 Triplets, P/B Corner Swap & 5-Second Ratio Proofs',
    tag: '📐 Viral Reel Companion · 2 of 50 Chapters',
    boardWeight: 'CBSE / HPBOSE Weightage: 12 Marks · Trigonometry Proofs + Heights & Distances',
    markingCues: [
      'Always identify which angle (∠A vs ∠C) is asked FIRST so P (opposite) & B (adjacent) never swap mistakenly (+1M).',
    ],
    author: 'Surinder Sir',
    diagramKey: 'trig-height',
    diagramCaption: 'Right Triangle ABC (7 · 24 · 25) — Perpendicular P Sits Opposite Active Angle ∠A',
    analogy: 'As Surinder Sir shows: spot the Pythagorean Triplet (3-4-5, 5-12-13, 7-24-25, 8-15-17) FIRST, label H (longest slant), then stand at ∠A so opposite wall = P!',
    story:
      'Think of a Right Triangle like a Cricket Pitch viewed from Angle Corner ∠A! Stand at A looking across the room: the wall staring right back at you is ALWAYS Perpendicular (P = 7), the floor touching your shoes is Base (B = 24), and the long sloped roof opposite 90° is Hypotenuse (H = 25). Move over to Corner C? Opposite wall shifts cleanly to AB = 24!',
    mnemonic:
      'P-B-P / H-H-B ("Pandit Badri Prasad / Har Har Bole") ⇒ sin = P/H (7/25), cos = B/H (24/25), tan = P/B (7/24)! Memorise Big 4 Triplets: 3-4-5 · 5-12-13 · 7-24-25 · 8-15-17!',
    flashcards: [
      { q: 'Right ΔABC right-angled at B has AB = 24, BC = 7. What is Hypotenuse AC instantly?', hint: 'Spot the famous 7-24-? triplet!', a: 'H = √(24² + 7²) = √(576 + 49) = √625 = 25! (7-24-25 Triplet!)' },
      { q: 'For that SAME 7-24-25 triangle (right ∠B, BC=7, AB=24): Find sin A vs sin C!', hint: 'Opposite wall swaps when jumping A → C!', a: 'sin A = BC/AC = 7/25! Jumping to ∠C faces AB = 24 ⇒ sin C = 24/25!' },
      { q: 'Value of sin 30° + cos 60° − tan 45° using finger trick:', hint: '½ + ½ − 1!', a: '0! Notice sin 30° and cos 60° BOTH equal ½ (complementary co-ratios!).' },
    ],
    mistakes: [
      { wrong: 'Assuming the vertical line on paper is ALWAYS Perpendicular even for sin C', fix: 'Perpendicular = side OPPOSITE the active angle! Stand at the asked corner FIRST before picking P and B!' },
    ],
    labId: 'trig',
    pages: [
      {
        heading: '1. Surinder Sir’s 3-Step Right-Triangle Solver (Opening Hook)',
        body: [
          'Step 1: Spot 90° corner (here ∠B) → side directly across 90° is ALWAYS Hypotenuse H = √(P² + B²).',
          'Step 2: Stand at asked angle ∠A → opposite wall BC = 7 is P, adjacent floor AB = 24 is B.',
          'Step 3: Read fractions cleanly: sin A = P/H = 7/25, cos A = B/H = 24/25, tan A = P/B = 7/24!',
        ],
        solved: {
          q: 'Walkthrough (7·24·25 Board Classic): In ΔABC right-angled at B, AB = 24 cm and BC = 7 cm. Compute sin A, cos A and verify sin²A + cos²A = 1.',
          steps: [
            'Find H via Pythagoras: AC = √(AB² + BC²) = √(24² + 7²) = √(576 + 49) = 25 cm.',
            'Stand at ∠A: Opposite side P = BC = 7 cm, Adjacent B = AB = 24 cm ⇒ sin A = 7/25, cos A = 24/25.',
            'Verify Identity: (7/25)² + (24/25)² = 49/625 + 576/625 = 625/625 = 1 ✓!',
          ],
          a: 'H = 25 ⇒ sin A = 7/25, cos A = 24/25 ⇒ (49 + 576)/625 = 1!',
        },
        formula: 'sin²θ + cos²θ = 1   |   1 + tan²θ = sec²θ   |   7² + 24² = 25²',
      },
    ],
  },
  {
    id: 'c10-phy-electricity',
    isPreview: true,
    klass: 'Class 10',
    subject: 'Physics',
    chapter: 'Electricity: Series/Parallel Bulbs & Wire Stretching',
    subtitle: 'Free Best-Of Preview · Why 60W Bulb Beats 100W in Series & n²R Wire Hack',
    tag: '⚡ Best-Of Preview · 3 of 50 Chapters',
    author: 'Surinder Sir',
    diagramKey: 'circuit',
    diagramCaption: 'Series Single-Loop Current vs Parallel Independent Home Wiring Branches',
    analogy: 'Stretch a copper dough snake 2× longer → it squeezes half as thick, so electric squeeze multiplies 2 × 2 = 4× (R_new = n² R)!',
    story:
      'Think of Series vs Parallel bulbs like a narrow single-lane hill road vs a 2-lane bypass! In Series, the SAME traffic current I squeezes through BOTH bulbs — so whichever bulb has higher internal bottleneck R (the 60W bulb, since R = V²/P!) heats up fiercest (I²R) and GLOWS BRIGHTER than 100W! Home sockets ALWAYS wire Parallel so 100W shines brighter cleanly!',
    mnemonic:
      'Wire Stretch Rule: n× Length ⇒ n²× Resistance! Series = Current I SAME (60W > 100W glow)! Parallel = Voltage V SAME (100W > 60W glow)!',
    flashcards: [
      { q: 'A 4 Ω copper wire is stretched to TRIPLE its length (volume constant). New resistance:', hint: 'R_new = n² R!', a: '3² × 4 = 36 Ω!' },
      { q: 'Why do Electric Toasters & Irons heat cleanly with Nichrome alloy instead of pure Copper?', hint: 'Resistivity + high-temp oxidation resistance!', a: 'Nichrome has high resistivity ρ AND does not burn/oxidise even when glowing 800°C red-hot!' },
    ],
    mistakes: [
      { wrong: 'Claiming 100W bulb always shines brightest even in Series connection', fix: 'Higher Wattage rating means LOWER resistance! In Series (same I), higher R (60W) wins I²R brightness!' },
    ],
    labId: 'circuit',
    pages: [
      {
        heading: '1. Ohm’s Law, Resistivity & Series Bulb Paradox (Opening Hook)',
        body: [
          'Resistivity ρ belongs strictly to the MATERIAL + Temperature — cutting or stretching wire NEVER changes ρ!',
          'Try our live Bulb Brightness & Series/Parallel toggle inside Concept Playground → ⚡ Live Circuit Lab!',
        ],
        formula: 'V = IR   |   R = ρL/A   |   Stretch n× ⇒ R_new = n²R',
      },
    ],
  },
  {
    id: 'c10-phy-light',
    isPreview: true,
    klass: 'Class 10',
    subject: 'Physics',
    chapter: 'Light: Reflection & Refraction',
    subtitle: 'Free Taste Preview · Ray Rules, Sign Convention & Mirror Formula',
    tag: '✨ Best-Of Preview · 4 of 50 Chapters',
    author: 'Surinder Sir',
    diagramKey: 'mirror-lens',
    diagramCaption: 'Concave Mirror · Real & Inverted Image Formed Between C & F',
    analogy: 'Walk with the torch beam (+ve along light)! Convex bends rays inward (+f lens); Concave pulls mirror focus to LEFT (−f)!',
    story:
      'Picture marching soldiers stepping slanted from concrete onto wet mud: the first boot in mud slows down while outside boots keep speed — pivoting the line TOWARDS the normal! Glass slows light from 3×10⁸ m/s down to 2×10⁸ m/s, bending rays inward towards the normal cleanly!',
    mnemonic:
      'Mirror = "Minus" (m = −v/u), Lens = "Plus" (m = +v/u)! Myopia = Concave (−); Hypermetropia = Convex (+)!',
    flashcards: [
      { q: 'Only Concave Mirror position forming an ERECT & MAGNIFIED image (Dentist mirror):', hint: 'Inside Focus!', a: 'Object kept between Pole P and Focus F (virtual erect magnified behind mirror)!' },
      { q: 'Which wave property stays CONSTANT entering glass from air?', hint: 'Beats/sec at the border never vanish!', a: 'Frequency ν stays 100% constant; only speed v & wavelength λ shrink by n!' },
    ],
    labId: 'optics',
    pages: [
      {
        heading: '1. Sign Convention (Cartesian Gold Rule — Opening Hook)',
        body: [
          'Always keep the Object on the LEFT → light travels LEFT to RIGHT. Concave mirror focal length is ALWAYS negative (−f)...',
        ],
        formula: 'Mirror: 1/v + 1/u = 1/f   |   Lens: 1/v − 1/u = 1/f   |   P = 100/f(cm)',
      },
    ],
  },
  {
    id: 'c11-chem-bonding',
    isPreview: true,
    klass: 'Class 11',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding: VSEPR, Hybridisation & MOT',
    subtitle: 'Free Taste Preview · Steric Formula H, Lone Pairs & MOT Magnetism',
    tag: '✨ Best-Of Preview · 5 of 50 Chapters',
    author: 'Surinder Sir',
    diagramKey: 'vsepr',
    diagramCaption: 'sp³ Tetrahedral (109.5°) vs sp² Trigonal Planar (120°) Geometries',
    analogy: 'Lone pairs occupy BIG chubby pillows pushing bonds closer — NH₃ squeezes to 107° and H₂O bends down to 104.5°!',
    story:
      'Tying 4 equal balloons around one center forms pure Tetrahedral CH₄ (109.5°). Replace two slender bond-balloons with two fat chubby Lone Pair pillows (H₂O): those pillows push harder together, squeezing the two tiny H legs inward down to 104.5°!',
    mnemonic:
      'H = ½[V + M − C + A]! Paramagnetic Oxygen O₂ has 2 unpaired π* electrons in MOT ⇒ liquid O₂ sticks straight between magnet poles!',
    flashcards: [
      { q: 'Find shape of XeF₄ in 4 seconds via H formula:', hint: 'H = ½(8 + 4) = 6 (4 bonds + 2 lone pairs)!', a: 'sp³d² with 2 opposite lone pairs ⇒ SQUARE PLANAR!' },
    ],
    labId: 'chem',
    pages: [
      {
        heading: '1. Instant Hybridisation Shortcut (Opening Hook)',
        body: [
          'Forget memorizing shapes individually: Steric Number H = ½ [Valence e⁻ + Monovalent H/X − Charge] predicts every geometry in 3 seconds...',
        ],
        formula: 'H = ½[V + M − C + A]   |   Bond Order = ½(Nb − Na)',
      },
    ],
  },
  {
    id: 'c12-phy-electrostatics',
    isPreview: true,
    klass: 'Class 12',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitor Dielectrics',
    subtitle: 'Free Best-Of Preview · Gauss Shell Shielding & Battery Connected vs Disconnected',
    tag: '⚡ Best-Of Preview · 6 of 50 Chapters',
    author: 'Surinder Sir',
    diagramKey: 'gauss-shell',
    diagramCaption: 'Gaussian Shell Flux (E=0 Inside, kQ/r² Outside) & Capacitor Dielectric Shielding',
    analogy: 'Dielectric slab K = tiny dipole umbrellas shielding capacitor plates so V drops K× and capacitance jumps UP K×!',
    story:
      'Inside a closed metal elevator or steel car during a thunderstorm, excess charges repel straight to the outer painted skin leaving E = 0 inside (Electrostatic Shielding!). Push a glass Dielectric slab between capacitor plates? Wait to check whether Battery stays plugged in (V locked ⇒ Q & Energy surge K×!) or unplugged (Q trapped ⇒ V & Energy drop 1/K!).',
    mnemonic:
      'Shell Potential vs Field: INSIDE hollow sphere E = 0 YET V = kQ/R stays CONSTANT! Outside Gauss Flux counts ONLY q_inside!',
    flashcards: [
      { q: 'One charge +q sits inside tiny sphere vs giant cube. Ratio of net outward Electric Flux?', hint: 'Gauss Φ = q_in / ε₀ ignores shape & radius!', a: '1 : 1 (Identical q_in / ε₀ regardless of surface size or shape!).' },
    ],
    labId: 'traps',
    pages: [
      {
        heading: '1. Gauss’s Law Flux & Dielectric Energy Rule (Opening Hook)',
        body: [
          'Electric Flux Φ = ∮ E·dA = q_in / ε₀! Charge sitting outside adds zero net flux (inflow = outflow).',
        ],
        formula: 'E_shell(in) = 0   |   V_shell(in) = kQ/R   |   Battery On: U → KU · Off: U → U/K',
      },
    ],
  },
  {
    id: 'c12-math-intde',
    isPreview: true,
    klass: 'Class 12',
    subject: 'Maths',
    chapter: 'Integrals, Areas & Differential Equations',
    subtitle: 'Free Taste Preview · King’s Property, ILATE & Linear DE Integrating Factor',
    tag: '✨ Best-Of Preview · 7 of 50 Chapters',
    author: 'Surinder Sir',
    diagramKey: 'calculus-int',
    diagramCaption: 'Definite Integral Area ∫ₐᵇ f(x) dx Between Curves & Tangents',
    analogy: 'King’s Property ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a−x)dx reads the integral backwards so I + I = 2I collapses messy roots cleanly to 1!',
    story:
      'Seeing a nasty square-root fraction ∫₀^(π/2) [√sin x / (√sin x + √cos x)] dx? DON’T substitute clumsily! Walk backwards from the opposite bank using King’s Property x → π/2 − x — the numerator flips to √cos x with IDENTICAL bottom, so adding I + I melts the entire mess straight down to ∫ 1 dx = π/2 ⇒ I = π/4!',
    mnemonic:
      'ILATE Integration By Parts Priority: Inverse → Log → Algebraic → Trig → Exponential! Never let "Log" sit Second without a 1!',
    flashcards: [
      { q: 'Evaluate ∫₋₁¹ (x⁵ cos x + 3x³) dx in 1 second!', hint: 'Check Odd f(−x) = −f(x) across symmetric [−a, +a]!', a: 'ZERO cleanly! Every odd term cancels symmetrically across origin!' },
    ],
    labId: 'maths',
    pages: [
      {
        heading: '1. Definite Integral Gold Symmetry (Opening Hook)',
        body: [
          'Before differentiating or substituting blindly, ALWAYS test P₄ King’s Property and eˣ[f(x) + f′(x)] — 60% of 5-mark board integrals crack in 3 lines...',
        ],
        formula: '∫ₐᵇ f(x)dx = ∫ₐᵇ f(a+b−x)dx   |   ∫ eˣ[f(x)+f′(x)]dx = eˣf(x) + C',
      },
    ],
  },
  {
    id: 'c12-bio-genetics',
    isPreview: true,
    klass: 'Class 12',
    subject: 'Biology',
    chapter: 'Inheritance Genetics & Molecular Basis (DNA/Lac)',
    subtitle: 'Free Taste Preview · Replication Fork polarity, Transcription & Lac Switch',
    tag: '✨ Best-Of Preview · 8 of 50 Chapters',
    author: 'Surinder Sir',
    diagramKey: 'dna-fork',
    diagramCaption: 'Replication Fork (5′→3′ Continuous vs Okazaki Fragments), Promoter & Lac Switch',
    analogy: 'Think of Promoter as the START landing pad for RNA Polymerase — Lactose is the VIP key that wakes the entire Lac Operon in seconds!',
    story:
      'Think of DNA inside Nucleus as an ultra-precious Master Architecture Blueprint — workers NEVER take the original outdoors onto muddy Ribosome construction sites! Instead, RNA Polymerase prints disposable mRNA copies (strictly 5′ → 3′!) and carries them out, while Bacteria keep Lac enzyme factories locked OFF until Lactose food arrives to pull the Repressor switch!',
    mnemonic:
      'STOP CODONS = "U Are Annoying (UAA), U Go Away (UGA), U Are Gone (UAG)"! DNA Pol ALWAYS builds 5′ → 3′!',
    flashcards: [
      { q: 'If Coding DNA strand runs 5′-ATGGCT-3′, write transcribed mRNA immediately:', hint: 'mRNA matches Coding strand, swap T → U!', a: '5′-AUGGCU-3′!' },
    ],
    labId: 'bio',
    pages: [
      {
        heading: '1. Why Replication Builds One Continuous & One Stitched Strand',
        body: [
          'DNA Polymerase works ONLY in 5′ → 3′ polarity! Because DNA strands run antiparallel, only the 3′→5′ template builds nonstop while the opposite builds Okazaki fragments...',
        ],
        formula: 'Chargaff: A = T, G = C   |   Lac Operon: z(β-gal), y(Permease), a(Transacetylase)',
      },
    ],
  },
]

export const PUBLIC_PEEK_PYQ = [
  {
    id: 'pyq10-2025-phy',
    isPreview: true,
    klass: 'Class 10',
    year: '2025',
    subject: 'Physics',
    marksTag: '5M + 3M',
    chapter: '2025 Board Paper · Human Eye Defects, Prism Dispersion & Power Numerical',
    subtitle: 'Free 10-Year Board Peek · Myopia Ray Diagram & Lens Power Opening Prompt',
    tag: '🏛 Free Board PYQ Peek · 2025 Class 10',
    author: 'Surinder Sir',
    diagramKey: 'human-eye',
    diagramCaption: 'Myopia (Focus Before Retina + Concave Fix) & Hypermetropia (Convex Fix)',
    analogy: 'Short eyeball pushes image BEHIND retina → pull back with Convex (+D); long eyeball pulls focus IN FRONT → diverge with Concave (−D)!',
    story:
      'Every Board examiner loves checking TWO things on this 5-marker: did you draw rays landing IN FRONT of retina for uncorrected Myopia before drawing the Concave lens pulling them back cleanly onto the Retina? And did you convert cm → METRES before calculating P = 1/f?',
    mnemonic: 'MY-opia = MY close is fine, far needs CONCAVE (−D)!',
    labId: 'optics',
    pages: [
      {
        heading: 'Q.1 (CBSE / HPBOSE 2025 · 5 Marks — Opening Prompt)',
        body: [
          'Explain Myopia with causes, labeled correction ray diagram & calculate corrective lens power for a student whose Far Point is 2.0 m...',
        ],
      },
    ],
  },
  {
    id: 'pyq12-2025-phy',
    isPreview: true,
    klass: 'Class 12',
    year: '2025',
    subject: 'Physics',
    marksTag: '5M + 3M',
    chapter: '2025 Board Paper · Step-Up/Down Transformer, AC Generator & Eddy Losses',
    subtitle: 'Free 10-Year Board Peek · Transformer Core Lamination & Step-Down Opening Prompt',
    tag: '🏛 Free Board PYQ Peek · 2025 Class 12',
    author: 'Surinder Sir',
    diagramKey: 'transformer',
    diagramCaption: 'Laminated Soft Iron Core Transformer (Primary Np, Secondary Ns, Magnetic Flux φ)',
    analogy: 'Step UP Voltage N_s > N_p ⇒ Current I_s drops down so high-voltage long-distance lines stop wasting heat as I²R!',
    story:
      'Notice why Transformer Laminations look like stacked iron toast slices glued with varnish: slicing solid iron into thin sheets forces swirling Eddy Current whirlpools into tiny pinched loops — slashing wasteful core heat dramatically!',
    mnemonic: 'Step-UP Voltage = Step-DOWN Current (V_p I_p = V_s I_s)! Works STRICTLY on AC (Zero Mutual Induction on steady DC)!',
    labId: 'circuit',
    pages: [
      {
        heading: 'Q.1 (CBSE / HPBOSE 2025 · 5 Marks — Opening Prompt)',
        body: [
          'State principle & derive turns ratio V_s/V_p = N_s/N_p for a Transformer, explain 4 energy losses & compute primary current at 90% efficiency...',
        ],
      },
    ],
  },
]
