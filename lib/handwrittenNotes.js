/* ─── HARSH SAINI · MASTER HANDWRITTEN NOTES LIBRARY (CLASS 10–12 PCM & PCB) ───
   Every chapter has multi-page crisp handwritten notes, formulas, common board/JEE/NEET
   traps, and hand-sketched fountain-pen SVG diagram references.
   Admin controls exact visibility per student inside /admin (custom matrix or by batch). */

export const MASTER_NOTES = [
  // ════════════════ CLASS 10 ════════════════
  {
    id: 'c10-phy-light',
    klass: 'Class 10',
    subject: 'Physics',
    chapter: 'Light · Reflection & Refraction',
    subtitle: 'Mirror Formula, Snell’s Law, Power & Ray Rules',
    tag: 'Class 10 Boards',
    author: 'Harsh Saini',
    diagramKey: 'mirror-lens',
    diagramCaption: 'Concave Mirror · Real & Inverted Image Formation between C & F',
    pages: [
      {
        heading: '1. Sign Convention (Cartesian Gold Rule)',
        body: [
          'Always place the object on the LEFT → light travels LEFT to RIGHT.',
          'All distances along incident light = +ve, opposite = −ve. Concave f is ALWAYS −ve; Convex f is ALWAYS +ve!',
        ],
        boxTitle: 'Harsh Sir Exam Trap ★',
        boxText: 'Magnification m = −v/u for mirrors, BUT m = +v/u for lenses! Never mix up the minus sign.',
        formula: 'Mirror: 1/v + 1/u = 1/f   |   Lens: 1/v − 1/u = 1/f   |   P = 1/f(m)',
      },
      {
        heading: '2. Snell’s Law & Refractive Index',
        body: [
          'n = c / v = sin i / sin r. Higher n means optically denser → ray bends TOWARDS the normal.',
          'For net power of thin lenses in contact: P = P₁ + P₂ (add with proper +/− signs!).',
        ],
        formula: 'n₂₁ = n₂ / n₁ = v₁ / v₂',
      },
    ],
  },
  {
    id: 'c10-phy-electricity',
    klass: 'Class 10',
    subject: 'Physics',
    chapter: 'Electricity · Ohm’s Law & Heating',
    subtitle: 'Series/Parallel Equivalents, Joule Heating & kWh',
    tag: 'Class 10 Boards',
    author: 'Harsh Saini',
    diagramKey: 'circuit',
    diagramCaption: 'Series Circuit with Ammeter in Series & Voltmeter in Parallel',
    pages: [
      {
        heading: '1. Resistance & Combination Rules',
        body: [
          'R = ρ L / A. If you stretch a wire to n× its length (volume const), new resistance becomes n²·R!',
          'Series: same current I, total R = R₁ + R₂. Parallel: same voltage V, 1/R = 1/R₁ + 1/R₂.',
        ],
        boxTitle: 'Board Numerical Shortcut',
        boxText: 'Two unequal bulbs in SERIES: lower wattage bulb glows BRIGHTER (P = I²R, and lower W means higher R!).',
        formula: 'H = I²Rt = VIt = V²t/R   |   1 kWh = 3.6 × 10⁶ J',
      },
    ],
  },
  {
    id: 'c10-chem-carbon',
    klass: 'Class 10',
    subject: 'Chemistry',
    chapter: 'Carbon & Its Compounds',
    subtitle: 'Catenation, Homologous Series, Ethanol & Soap Micelles',
    tag: 'Class 10 Boards',
    author: 'Harsh Saini',
    diagramKey: 'carbon',
    diagramCaption: 'Tetravalent Covalent Bonding & Ethanol Functional Group (−OH)',
    pages: [
      {
        heading: '1. Why Carbon Forms Millions of Compounds',
        body: [
          'Tetravalency (shares 4 e⁻, never forms C⁴⁺ or C⁴⁻) + Catenation (strong C−C single/double/triple bonds).',
          'Homologous series differs by −CH₂− unit (14 u mass) and shows same chemical properties.',
        ],
        boxTitle: 'Must-Write Board Equations',
        boxText: 'Esterification: CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ (sweet smell) + H₂O (conc. H₂SO₄). Saponification reverses it with NaOH!',
        formula: 'Alkane: CₙH₂ₙ₊₂   ·   Alkene: CₙH₂ₙ   ·   Alkyne: CₙH₂ₙ₋₂',
      },
    ],
  },
  {
    id: 'c10-math-trig',
    klass: 'Class 10',
    subject: 'Maths',
    chapter: 'Trigonometry & Applications',
    subtitle: 'Identities, Complementary Angles & Heights-Distances',
    tag: 'Class 10 Boards',
    author: 'Harsh Saini',
    diagramKey: 'trig-height',
    diagramCaption: 'Right Triangle Angle of Elevation θ · tan θ = Height / Base',
    pages: [
      {
        heading: '1. Three Fundamental Pythagorean Identities',
        body: [
          '1) sin²θ + cos²θ = 1    2) 1 + tan²θ = sec²θ    3) 1 + cot²θ = cosec²θ.',
          'Trick for proving LHS = RHS: convert tan, cot, sec, cosec everything into sinθ & cosθ when stuck!',
        ],
        boxTitle: 'Harsh Sir 3-Second Proof Tip',
        boxText: '(secθ + tanθ)(secθ − tanθ) = 1 always! Use this reciprocal pair whenever secθ + tanθ = p appears.',
        formula: 'sin 30° = ½   ·   cos 30° = √3/2   ·   tan 45° = 1   ·   tan 60° = √3',
      },
    ],
  },
  {
    id: 'c10-bio-life',
    klass: 'Class 10',
    subject: 'Biology',
    chapter: 'Life Processes · Heart & Nephron',
    subtitle: 'Double Circulation, Photosynthesis & Urine Formation',
    tag: 'Class 10 Boards',
    author: 'Harsh Saini',
    diagramKey: 'heart',
    diagramCaption: 'Human Heart 4 Chambers & Double Circulation Flow',
    pages: [
      {
        heading: '1. Human Heart & Double Circulation',
        body: [
          'Right side handles DEOXYGENATED blood (Vena Cava → RA → RV → Pulmonary Artery → Lungs).',
          'Left side handles OXYGENATED blood (Lungs → Pulmonary Vein → LA → LV → Aorta). LV wall is thickest!',
        ],
        boxTitle: 'Exam Exception Alert',
        boxText: 'Arteries carry oxygenated blood EXCEPT Pulmonary Artery. Veins carry deoxygenated EXCEPT Pulmonary Vein!',
        formula: 'Nephron = Bowman’s Capsule + Glomerulus (Ultrafiltration) + Tubules (Reabsorption)',
      },
    ],
  },

  // ════════════════ CLASS 11 PCM & PCB ════════════════
  {
    id: 'c11-phy-projectile',
    klass: 'Class 11',
    subject: 'Physics',
    chapter: 'Kinematics · Projectile Motion',
    subtitle: 'Trajectory, Time of Flight, Maximum Height & Range',
    tag: 'Class 11 · JEE / NEET / NDA',
    author: 'Harsh Saini',
    diagramKey: 'projectile',
    diagramCaption: 'Parabolic Path u at angle θ · Horizontal Velocity u cosθ Stays Constant',
    pages: [
      {
        heading: '1. Split X & Y Axes Independently',
        body: [
          'X-direction has ZERO acceleration (aₓ = 0) → uₓ = u cosθ stays constant everywhere, even at the peak!',
          'Y-direction obeys gravity (aᵧ = −g) → vᵧ becomes 0 at the highest point.',
        ],
        boxTitle: 'Harsh Sir JEE/NEET Shortcut ★',
        boxText: 'Same horizontal Range R occurs for complementary angles θ and (90° − θ)! Maximum range occurs at 45° (R_max = u²/g).',
        formula: 'T = 2u sinθ / g   |   H = u² sin²θ / 2g   |   R = u² sin2θ / g',
      },
    ],
  },
  {
    id: 'c11-phy-rotation',
    klass: 'Class 11',
    subject: 'Physics',
    chapter: 'Rotational Motion & Rolling',
    subtitle: 'Moment of Inertia, Torque, Angular Momentum & Incline',
    tag: 'Class 11 · JEE / NEET',
    author: 'Harsh Saini',
    diagramKey: 'incline-rot',
    diagramCaption: 'Pure Rolling on Incline · Static Friction Provides Torque τ = fR',
    pages: [
      {
        heading: '1. Rolling Acceleration Without Slipping',
        body: [
          'Solid sphere (I = 2/5 mR²) reaches bottom fastest, hollow ring (I = mR²) reaches last!',
          'Condition for pure rolling: v_cm = ωR and static friction f_s does ZERO work.',
        ],
        boxTitle: 'Golden Formula Table',
        boxText: 'a = g sinθ / (1 + I / mR²). Remember k²/R²: Ring = 1, Disc = ½, Hollow Sphere = ⅔, Solid Sphere = ⅖.',
        formula: 'τ = Iα   |   L = Iω = r × p   |   KE_total = ½mv²(1 + k²/R²)',
      },
    ],
  },
  {
    id: 'c11-chem-bonding',
    klass: 'Class 11',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding · VSEPR & MOT',
    subtitle: 'Hybridisation, Lone Pair Repulsion & Bond Order',
    tag: 'Class 11 · JEE / NEET',
    author: 'Harsh Saini',
    diagramKey: 'vsepr',
    diagramCaption: 'sp³ Tetrahedral (109.5°) vs sp² Trigonal Planar (120°) Geometries',
    pages: [
      {
        heading: '1. Fast Hybridisation Formula H',
        body: [
          'Steric Number H = ½ [ Valence e⁻ of Central Atom + Monovalent atoms − Cation charge + Anion charge ].',
          'Repulsion order: Lone-Pair–Lone-Pair > LP–BP > BP–BP (so NH₃ = 107°, H₂O = 104.5°).',
        ],
        boxTitle: 'MOT Paramagnetic Trick',
        boxText: 'Total electrons 10 or 16 (like B₂, O₂) or any odd total e⁻ is ALWAYS Paramagnetic! Bond Order = ½(N_b − N_a).',
        formula: 'H = 2 (sp, 180°) · 3 (sp², 120°) · 4 (sp³, 109.5°) · 5 (sp³d)',
      },
    ],
  },
  {
    id: 'c11-chem-thermo',
    klass: 'Class 11',
    subject: 'Chemistry',
    chapter: 'Thermodynamics & Equilibrium',
    subtitle: 'First Law, Enthalpy Profile, ΔG Spontaneity & Kp/Kc',
    tag: 'Class 11 · JEE / NEET',
    author: 'Harsh Saini',
    diagramKey: 'enthalpy',
    diagramCaption: 'Exothermic Reaction Coordinate · Ea vs ΔH < 0',
    pages: [
      {
        heading: '1. Spontaneity & Gibbs Energy ΔG',
        body: [
          'Chemistry sign convention: Heat absorbed q = +ve, Work done ON system w = +ve (ΔU = q + w).',
          'ΔG = ΔH − TΔS. Reaction is spontaneous at ALL T if ΔH < 0 and ΔS > 0!',
        ],
        formula: 'ΔG° = −2.303 RT log K   |   Kp = Kc (RT)^Δn_g',
      },
    ],
  },
  {
    id: 'c11-math-conics',
    klass: 'Class 11',
    subject: 'Maths',
    chapter: 'Conic Sections · Parabola & Ellipse',
    subtitle: 'Focus, Directrix, Latus Rectum & Parametric Tangents',
    tag: 'Class 11 · JEE / NDA',
    author: 'Harsh Saini',
    diagramKey: 'parabola',
    diagramCaption: 'Standard Parabola y² = 4ax · Focus S(a,0) & Directrix x = −a',
    pages: [
      {
        heading: '1. Standard Conic Essentials',
        body: [
          'Every point P(x, y) on y² = 4ax satisfies PS = PM (eccentricity e = 1). Focal chord focal length SP = a + x₁.',
          'Parametric point on y² = 4ax is (at², 2at). Tangent: ty = x + at².',
        ],
        boxTitle: 'Harsh Sir Conics Golden Rule',
        boxText: 'Equation of tangent at (x₁, y₁) to ANY 2° conic: replace x² → xx₁, y² → yy₁, 2x → x+x₁, 2y → y+y₁ (T = 0 rule!).',
        formula: 'Parabola e = 1   |   Ellipse e < 1 (LR = 2b²/a)   |   Hyperbola e > 1',
      },
    ],
  },
  {
    id: 'c11-bio-cellcycle',
    klass: 'Class 11',
    subject: 'Biology',
    chapter: 'Cell Cycle & Cell Division',
    subtitle: 'Interphase (G₁-S-G₂), Mitosis vs Meiosis Crossing Over',
    tag: 'Class 11 · NEET Favorite',
    author: 'Harsh Saini',
    diagramKey: 'cell-cycle',
    diagramCaption: 'Eukaryotic Cell Cycle · DNA Doubles in S Phase (Chromosome Count Stays 2n)',
    pages: [
      {
        heading: '1. Interphase & S-Phase NEET Trap',
        body: [
          'In S (Synthesis) phase, DNA content doubles from 2C → 4C, BUT chromosome number 2n DOES NOT CHANGE!',
          'Meiosis I Prophase-I has 5 substages (L-Z-P-D-D): Crossing over occurs in Pachytene (Recombinase); Chiasmata seen in Diplotene!',
        ],
        formula: 'Mnemonic: Lata Zara Paani De Do → Leptotene, Zygotene, Pachytene, Diplotene, Diakinesis',
      },
    ],
  },

  // ════════════════ CLASS 12 PCM & PCB ════════════════
  {
    id: 'c12-phy-electrostatics',
    klass: 'Class 12',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitors',
    subtitle: 'Gauss’s Law, Electric Potential & Dielectric Slabs',
    tag: 'Class 12 · Boards + JEE/NEET',
    author: 'Harsh Saini',
    diagramKey: 'electrostatics',
    diagramCaption: 'Gaussian Flux Surface Φ = q_in/ε₀ & Parallel-Plate Capacitor with Dielectric K',
    pages: [
      {
        heading: '1. Gauss’s Law & Field Results',
        body: [
          'Φ = ∮ E·dA = q_in / ε₀. Charge OUTSIDE the closed surface produces ZERO net flux through it!',
          'Infinite sheet E = σ / 2ε₀ (independent of distance r!). Inside hollow charged conductor: E = 0, V = const.',
        ],
        boxTitle: 'Battery Connected vs Disconnected Trap ★★★',
        boxText: 'Disconnected (Q const): insert slab K → V = V₀/K, E = E₀/K, U = U₀/K. Connected (V const): Q = KQ₀, C = KC₀, U = KU₀!',
        formula: 'U = ½CV² = Q²/2C   |   Energy Loss ΔH = ½[C₁C₂/(C₁+C₂)](V₁−V₂)²',
      },
    ],
  },
  {
    id: 'c12-phy-wheatstone',
    klass: 'Class 12',
    subject: 'Physics',
    chapter: 'Current Electricity & Kirchhoff',
    subtitle: 'Drift Velocity, KVL/KCL Loops & Balanced Wheatstone Bridge',
    tag: 'Class 12 · Boards + JEE/NEET',
    author: 'Harsh Saini',
    diagramKey: 'wheatstone',
    diagramCaption: 'Balanced Wheatstone Bridge · Zero Galvanometer Deflection when P/Q = R/S',
    pages: [
      {
        heading: '1. Drift Speed & Microscopic Ohm’s Law',
        body: [
          'I = n e A v_d where v_d = (eE / m)τ. As temperature increases, relaxation time τ decreases → metallic resistivity ρ rises.',
          'Balanced Wheatstone bridge: P/Q = R/S ⇒ remove central resistor/galvanometer cleanly!',
        ],
        formula: 'ΣI_in = ΣI_out (KCL)   |   ΣΔV_loop = 0 (KVL)   |   E_cell = V + Ir',
      },
    ],
  },
  {
    id: 'c12-phy-optics',
    klass: 'Class 12',
    subject: 'Physics',
    chapter: 'Ray & Wave Optics · Prism & YDSE',
    subtitle: 'Lens Maker’s Formula, Minimum Deviation & Fringe Width',
    tag: 'Class 12 · High-Weightage Boards',
    author: 'Harsh Saini',
    diagramKey: 'prism-ydse',
    diagramCaption: 'Prism Deviation (δ = i + e − A) & Young’s Double Slit Interference (β = λD/d)',
    pages: [
      {
        heading: '1. Prism & Minimum Deviation (δ_m)',
        body: [
          'At minimum deviation: i = e and r₁ = r₂ = A/2. Small-angle thin prism formula: δ = (μ − 1)A.',
          'Lens Maker’s Formula: 1/f = (μ_lens/μ_med − 1)(1/R₁ − 1/R₂). Dip in higher-μ liquid → focal length increases!',
        ],
        boxTitle: 'YDSE Board / JEE Shortcut',
        boxText: 'Fringe width β = λD/d. In water (μ), λ becomes λ/μ so fringe width shrinks to β/μ! Resultant intensity I = 4I₀ cos²(φ/2).',
        formula: 'μ = sin[(A + δ_m)/2] / sin(A/2)   |   I_max / I_min = (√I₁ + √I₂)² / (√I₁ − √I₂)²',
      },
    ],
  },
  {
    id: 'c12-chem-electrochem',
    klass: 'Class 12',
    subject: 'Chemistry',
    chapter: 'Electrochemistry · Nernst & Cells',
    subtitle: 'Galvanic Cell, Nernst Equation, Kohlrausch & Faraday',
    tag: 'Class 12 · Boards + JEE/NEET',
    author: 'Harsh Saini',
    diagramKey: 'galvanic',
    diagramCaption: 'Daniell Cell · Anode Oxidation (−) → Cathode Reduction (+) with Salt Bridge',
    pages: [
      {
        heading: '1. LOAN Mnemonic + Nernst at 298 K',
        body: [
          'LOAN = Left · Oxidation · Anode · Negative! Salt bridge keeps both half-cells electrically neutral.',
          'E_cell = E°_cell − (0.0591 / n) log₁₀([Anode] / [Cathode]). At equilibrium, E_cell = 0!',
        ],
        formula: 'ΔG° = −nFE°_cell   |   E°_cell = (0.0591/n) log Kc   |   Λ°_m = ν₊λ°₊ + ν₋λ°₋',
      },
    ],
  },
  {
    id: 'c12-chem-organic',
    klass: 'Class 12',
    subject: 'Chemistry',
    chapter: 'Organic Named Reactions Cheatbook',
    subtitle: 'Aldol, Cannizzaro, Sandmeyer, Haloform & Reimer-Tiemann',
    tag: 'Class 12 · Must-Learn Reactions',
    author: 'Harsh Saini',
    diagramKey: 'organic-arrows',
    diagramCaption: 'Aldol Condensation Enolate Attack on Carbonyl (Needs α-Hydrogen)',
    pages: [
      {
        heading: '1. Golden Organic Mechanism Differentiators',
        body: [
          'Has α-Hydrogen + dil. NaOH → Aldol Condensation (β-hydroxy aldehyde/ketone → heat gives α,β-unsaturated!).',
          'NO α-Hydrogen (HCHO, PhCHO) + conc. NaOH → Cannizzaro Disproportionation (one alcohol + one carboxylate salt)!',
          'Iodoform Test (CHI₃ yellow ppt with I₂ + NaOH): positive ONLY for CH₃−C(=O)− or CH₃−CH(OH)− groups!',
        ],
        boxTitle: 'Aniline Diazo Bridge',
        boxText: 'Aniline + NaNO₂/HCl (0–5°C) → Benzene Diazonium Chloride (N₂⁺Cl⁻): Cu₂Cl₂ = Sandmeyer, KI = Iodobenzene, H₃PO₂ = Benzene!',
        formula: 'Carbylamine Test (CHCl₃ + KOH): ONLY 1° Amines give foul-smelling Isocyanide (R−NC)!',
      },
    ],
  },
  {
    id: 'c12-math-vectors3d',
    klass: 'Class 12',
    subject: 'Maths',
    chapter: 'Vectors & 3D Geometry',
    subtitle: 'Shortest Distance Between Skew Lines, Planes & Cross Product',
    tag: 'Class 12 · Boards + NDA / JEE',
    author: 'Harsh Saini',
    diagramKey: 'vectors-3d',
    diagramCaption: '3D Coordinate Frame & Shortest Distance Between Skew Lines along b₁ × b₂',
    pages: [
      {
        heading: '1. Dot vs Cross Product + Shortest Distance',
        body: [
          'Angle cosθ = (a·b) / (|a||b|). Area of triangle = ½ |a × b|. Coplanarity: [a b c] = 0!',
          'Skew lines r = a₁ + λb₁ and r = a₂ + μb₂: always project (a₂ − a₁) onto unit perpendicular normal (b₁ × b₂)!',
        ],
        boxTitle: '5-Mark Board Guaranteed Question ★',
        boxText: 'If b₁ × b₂ = 0 (parallel lines!), DO NOT divide by 0 — switch to Parallel Lines Distance formula: |(a₂ − a₁) × b| / |b|!',
        formula: 'd_skew = | (a₂ − a₁) · (b₁ × b₂) | / |b₁ × b₂|',
      },
    ],
  },
  {
    id: 'c12-math-matrices',
    klass: 'Class 12',
    subject: 'Maths',
    chapter: 'Matrices & Determinants',
    subtitle: 'Adjoint Properties, Matrix Method Linear Systems & Inverse',
    tag: 'Class 12 · Boards + NDA',
    author: 'Harsh Saini',
    diagramKey: 'matrices',
    diagramCaption: 'Matrix Equation AX = B · Unique Solution X = A⁻¹B when |A| ≠ 0',
    pages: [
      {
        heading: '1. Adjoint Shortcuts Every Board MCQ Asks',
        body: [
          'For n × n square matrix A: |adj A| = |A|^(n−1). And |kA| = kⁿ |A| (do NOT forget the power n!).',
          'Symmetric: Aᵀ = A. Skew-Symmetric: Aᵀ = −A (all diagonal elements are ZERO; odd-order skew determinant = 0!).',
        ],
        formula: 'A(adj A) = (adj A)A = |A| I   |   (AB)⁻¹ = B⁻¹ A⁻¹',
      },
    ],
  },
  {
    id: 'c12-bio-dna',
    klass: 'Class 12',
    subject: 'Biology',
    chapter: 'Molecular Basis · DNA & Lac Operon',
    subtitle: 'Replication Fork, Transcription Unit & Lac Operon Switch',
    tag: 'Class 12 · High-Yield NEET/Boards',
    author: 'Harsh Saini',
    diagramKey: 'dna-fork',
    diagramCaption: 'DNA Replication Fork · Continuous Leading (5′→3′) vs Okazaki Lagging Strand',
    pages: [
      {
        heading: '1. Replication & Transcription Polarity Rules',
        body: [
          'DNA Polymerase works ONLY 5′ → 3′! Template 3′→5′ grows continuously (Leading); 5′→3′ forms Okazaki fragments joined by DNA Ligase.',
          'Transcription: Coding strand has exact same base sequence as RNA (just replace T with U!).',
        ],
        boxTitle: 'Lac Operon 1-Line Switch',
        boxText: 'Lactose = Inducer! When present, it binds Repressor protein → RNA Polymerase transcribes z (β-gal), y (permease), a (transacetylase).',
        formula: 'Central Dogma: DNA —(Replication)→ DNA —(Transcription)→ mRNA —(Translation)→ Protein',
      },
    ],
  },
  {
    id: 'c12-bio-immunity',
    klass: 'Class 12',
    subject: 'Biology',
    chapter: 'Human Health, Immunity & IgG',
    subtitle: 'H₂L₂ Antibody Structure, Active vs Passive & ELISA',
    tag: 'Class 12 · NEET & Boards',
    author: 'Harsh Saini',
    diagramKey: 'antibody',
    diagramCaption: 'Antibody (H₂L₂) Molecule · Heavy & Light Chains + Disulfide Bridges',
    pages: [
      {
        heading: '1. Acquired Immunity & Antibody Classes',
        body: [
          'B-Lymphocytes make army of proteins (Antibodies, Humoral response). T-Lymphocytes mediate Cell-Mediated Immunity (graft rejection!).',
          'IgA in mother’s colostrum gives Natural Passive Immunity; IgE triggers allergies (histamine from mast cells); IgG crosses placenta!',
        ],
        formula: 'AIDS = Retrovirus HIV attacks Helper T-Cells (CD4) · Confirmed by ELISA test',
      },
    ],
  },
]

export const NOTE_CLASSES = ['Class 10', 'Class 11', 'Class 12']
export const NOTE_SUBJECTS = ['Physics', 'Chemistry', 'Maths', 'Biology']

/* Cartoon Piece-of-Cake Analogies, Interactive Arcade Lab links & Quick-Check MCQs for every note */
export const NOTE_ENHANCEMENTS = {
  'c10-phy-light': {
    labId: 'phys',
    analogy: 'Walk with the torch beam (+ve along light)! Convex lens/mirror pulls focus to the right (+f); Concave bounces light back to the left (−f)!',
    quiz: { q: 'Which mirror always forms a diminished virtual image for rear-view mirrors?', opts: ['Plane', 'Convex Mirror', 'Concave Mirror'], a: 1 },
  },
  'c10-phy-electricity': {
    labId: 'phys',
    analogy: 'Stretch a toothpaste pipe thinner & 2× longer: water faces BOTH 2× road AND ½ width = 4× squeeze (n²R)! In Series narrowest 40W wins the glow!',
    quiz: { q: 'Wire stretched to 3× original length (same volume) gives new resistance:', opts: ['3R', '6R', '9R'], a: 2 },
  },
  'c10-chem-carbon': {
    labId: 'chem',
    analogy: 'Carbon holds 4 hands like a square-dance captain — never gives or steals 4 electrons, so it links chains & rings effortlessly!',
    quiz: { q: 'Sweet-smelling compound formed when Ethanoic Acid reacts with Ethanol:', opts: ['Soap Micelle', 'Ester (Ethyl Ethanoate)', 'Methane'], a: 1 },
  },
  'c10-math-trig': {
    labId: 'quiz',
    analogy: 'sin²θ + cos²θ = 1 is literally Pythagoras inside a circle of radius 1! Stick tan, cot, sec, cosec back to sin/cos whenever stuck!',
    quiz: { q: 'If secθ + tanθ = 4, what equals (secθ − tanθ)?', opts: ['4', '1/4', '−4'], a: 1 },
  },
  'c10-bio-life': {
    labId: 'bio',
    analogy: 'Heart = Double-decker house: Right side pumps blue tired blood to Lungs for oxygen refill; Left side blasts red fresh blood to toes!',
    quiz: { q: 'Which chamber of the human heart has the THICKEST muscular wall?', opts: ['Right Atrium', 'Right Ventricle', 'Left Ventricle'], a: 2 },
  },
  'c11-phy-projectile': {
    labId: 'phys',
    analogy: 'At maximum height the ball stops going UP (vᵧ = 0), but the conveyor belt moving sideways NEVER stops (vₓ = u cosθ)!',
    quiz: { q: 'At peak height of projectile motion, angle between velocity and acceleration g is:', opts: ['0°', '45°', '90°'], a: 2 },
  },
  'c11-phy-rotation': {
    labId: 'phys',
    analogy: 'Solid Sphere hugs its weight tight near center (small I = ⅖mR²) so gravity spins it straight down the ramp FIRST — hollow Ring wakes up last!',
    quiz: { q: 'Rolling down same incline together without slipping: which wins the race?', opts: ['Hollow Ring', 'Flat Disc', 'Solid Sphere'], a: 2 },
  },
  'c11-chem-bonding': {
    labId: 'chem',
    analogy: 'Lone pairs are grumpy fat elbows at a round dinner table — NH₃ elbows bonds down to 107°, H₂O’s two lone pairs squeeze H-bonds to 104.5°!',
    quiz: { q: 'According to MOT, how many unpaired electrons make O₂ (16 e⁻) paramagnetic?', opts: ['0', '2 in π*', '4'], a: 1 },
  },
  'c11-chem-thermo': {
    labId: 'chem',
    analogy: 'Atoms only react if they jump high enough over Activation Hill Eₐ! Heat = fast bounce; Catalyst = secret tunnel sliced halfway through the hill!',
    quiz: { q: 'Condition guaranteeing ΔG < 0 (Spontaneous) at ALL temperatures:', opts: ['ΔH > 0, ΔS < 0', 'ΔH < 0, ΔS > 0', 'ΔH > 0, ΔS = 0'], a: 1 },
  },
  'c11-math-conics': {
    labId: 'phys',
    analogy: 'Parabola dish bounces EVERY horizontal sunbeam straight onto Focus S(a, 0) — that is why satellite dishes & car headlights use y² = 4ax!',
    quiz: { q: 'Length of Latus Rectum of parabola y² = 12x:', opts: ['3', '6', '12'], a: 2 },
  },
  'c11-bio-cellcycle': {
    labId: 'bio',
    analogy: 'Xeroxing a 46-page book doubles the pages (2C → 4C in S phase), but it is STILL 1 bound book per chromosome — so chromosome count stays 2n!',
    quiz: { q: 'Crossing over between non-sister chromatids happens during which stage?', opts: ['Zygotene', 'Pachytene', 'Diplotene'], a: 1 },
  },
  'c12-phy-electrostatics': {
    labId: 'phys',
    analogy: 'Slip a dielectric plastic K inside capacitor plates: charges hide behind insulating shields, cutting electric field K× smaller while Battery connected pumps K× more charge!',
    quiz: { q: 'An electric charge q placed OUTSIDE a closed sphere contributes net flux:', opts: ['q/ε₀', '−q/ε₀', 'Zero'], a: 2 },
  },
  'c12-phy-wheatstone': {
    labId: 'phys',
    analogy: 'If left ratio P/Q equals right ratio R/S, BOTH midpoints sit at identical voltage height — no current bothers crossing the central bridge!',
    quiz: { q: 'When metallic conductor temperature rises, relaxation time τ and resistivity ρ behave as:', opts: ['τ drops, ρ rises', 'τ rises, ρ drops', 'Both rise'], a: 0 },
  },
  'c12-phy-optics': {
    labId: 'phys',
    analogy: 'Dip a glass magnifying lens inside thicker honey/oil: light barely bends at the boundary so focal length stretches HUGE (or flips to diverging)!',
    quiz: { q: 'Young’s Double Slit apparatus immersed in water (μ = 4/3): fringe width β will:', opts: ['Increase 4/3×', 'Shrink to 3β/4', 'Stay unchanged'], a: 1 },
  },
  'c12-chem-electrochem': {
    labId: 'chem',
    analogy: 'Never forget LOAN: Left = Oxidation = Anode = Negative (−)! Electrons leave left anode pole through wire; Salt Bridge refills ions so traffic never jams!',
    quiz: { q: 'At the Anode of an electrochemical cell (Galvanic), what ALWAYS happens?', opts: ['Oxidation (e⁻ lost)', 'Reduction', 'Zero electron flow'], a: 0 },
  },
  'c12-chem-organic': {
    labId: 'chem',
    analogy: 'No α-Hydrogen (like Benzaldehyde/Formaldehyde)? It plays selfish Robin Hood — one molecule oxidizes to acid salt while twin reduces to alcohol (Cannizzaro)!',
    quiz: { q: 'Warming Methyl Ketone (CH₃CO−) with I₂ + NaOH produces yellow crystals of:', opts: ['Chloroform', 'Iodoform (CHI₃)', 'Methanol'], a: 1 },
  },
  'c12-math-vectors3d': {
    labId: 'quiz',
    analogy: 'Two skydiving planes never cross paths: perpendicular direction is ALWAYS b₁ × b₂ — project the gap vector onto that elevator shaft!',
    quiz: { q: 'Area of triangle spanned by adjacent vectors a and b is:', opts: ['a · b', '½ |a × b|', '|a × b|'], a: 1 },
  },
  'c12-math-matrices': {
    labId: 'quiz',
    analogy: 'Skew-symmetric matrix Aᵀ = −A locks diagonal entries to zero (x = −x ⇒ x = 0)! Odd-order skew determinant ALWAYS collapses to 0!',
    quiz: { q: 'Value of |3A| when A is a 3 × 3 matrix with |A| = 2:', opts: ['6', '18', '54 (3³ × 2)'], a: 2 },
  },
  'c12-bio-dna': {
    labId: 'bio',
    analogy: 'Lactose sugar is the VIP Key! When Lactose shows up, it tackles the sleeping Repressor guard off the Lac Operator so enzymes switch ON in seconds!',
    quiz: { q: 'In Lac Operon, which small sugar acts as the real Inducer switching transcription ON?', opts: ['Glucose', 'Lactose / Allolactose', 'Galactose'], a: 1 },
  },
  'c12-bio-immunity': {
    labId: 'bio',
    analogy: 'Antibody = Y-shaped H₂L₂ slingshot! Two Heavy legs + Two Light arms welded by Disulfide bridges, catching antigen enemies at the top Y forks!',
    quiz: { q: 'Which antibody class is abundant in mother’s colostrum giving newborn passive immunity?', opts: ['IgA', 'IgE', 'IgM'], a: 0 },
  },
}

/* Compute whether an individual student may see a given note card:
   1. Custom per-student overrides (`s.noteMatrix[note.id]`) win first if defined!
   2. Otherwise if `s.noteAccessMode === 'custom'`, ONLY explicitly true IDs show!
   3. Otherwise match by global note rule + student's batch/classGroup cleanly. */
export function resolveStudentNotes(allNotes, student = {}, globalConfig = {}) {
  const matrix = student?.noteMatrix || {}
  const customOnly = student?.noteAccessMode === 'custom'
  const rules = globalConfig?.rules || {}
  const batchText = `${student?.batch || ''} ${student?.classGroup || ''} ${student?.course || ''}`.toLowerCase()

  return allNotes.filter((n) => {
    // 1. Per-student explicit override wins
    if (Object.prototype.hasOwnProperty.call(matrix, n.id)) {
      return !!matrix[n.id]
    }
    if (customOnly) return false

    // 2. Global rule on custom/curated note
    const r = rules[n.id] || n.visibility || {}
    if (r.mode === 'hidden') return false
    if (r.mode === 'selected') {
      return Array.isArray(r.studentIds) && r.studentIds.includes(student.id)
    }

    // 3. Smart batch matching by class + stream (unless set to 'all')
    if (r.mode === 'all') return true
    if (batchText) {
      if (batchText.includes('10') && n.klass !== 'Class 10') return false
      if (batchText.includes('11') && !batchText.includes('12') && n.klass === 'Class 10') return false
      if (batchText.includes('12') && n.klass === 'Class 10') return false
      if (batchText.includes('pcb') && n.subject === 'Maths') return false
      if (batchText.includes('pcm') && n.subject === 'Biology') return false
      if (batchText.includes('nda') && n.subject === 'Biology') return false
    }
    return true
  })
}
