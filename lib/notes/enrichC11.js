/* ─── CLASS 11 DEEP EXAM + JEE/NEET/NDA NOTES, EASY STORIES & FLASHCARDS ─── */

export const ENRICH_C11 = {
  'c11-phy-kinematics': {
    story:
      'Think of a Projectile like two teammates inside separate glass elevators: Player Horizontal glides sideways across the field at constant u cosθ forever with ZERO gravity pulling sideways! Player Vertical shoots straight up against g, pauses for one heartbeat at peak (vᵧ = 0), and drops down symmetrically! Put both movies on one camera = perfect Parabola!',
    mnemonic:
      'Rain-Man Umbrella Cheat: NEVER subtract upside down — compute v_rain − v_man = v_rain + (−v_man) visually! Complementary Projectile Range Rule: Angles θ and (90° − θ) ALWAYS hit the EXACT SAME Range R!',
    flashcards: [
      { q: 'Two balls launch at same speed u at angles 37° and 53°. Compare Horizontal Ranges & Heights:', hint: '37° + 53° = 90°!', a: 'Identical Horizontal Range (R₁ = R₂)! Height ratio H₁/H₂ = tan²37° = (3/4)² = 9 : 16!' },
      { q: 'In Vander Waals [P + a/V²](V − b) = RT, find dimensions of a and b:', hint: 'Only identical dimensions add/subtract!', a: '[b] = Volume [L³]; [a] = [P][V²] = [ML⁻¹T⁻²][L⁶] = [ML⁵T⁻²]!' },
      { q: 'Area under Force-Time (F−t) graph vs Velocity-Time (v−t) graph give:', hint: 'Integrate both!', a: 'Area(F−t) = Impulse (Δp)! Area(v−t) = Displacement (Δx)!' },
    ],
    mistakes: [
      { wrong: 'Claiming velocity is ZERO at the highest point of an oblique projectile', fix: 'Only Vertical component vᵧ = 0 at peak! Horizontal component u cosθ stays alive throughout flight!' },
      { wrong: 'Using s = ut + ½at² when acceleration a varies with time', fix: 'SUVAT equations ONLY work for CONSTANT acceleration! For variable a(t) or a(x), integrate v = ∫a dt or v dv = a dx!' },
    ],
    practice: [
      { q: 'Body dropped from balloon rising upwards at 10 m/s starts falling with initial velocity:', opts: ['0 m/s', '+10 m/s UPWARDS!', '−10 m/s'], a: 1 },
      { q: 'Percent error in sphere Volume when radius R has ±2% measurement error:', opts: ['±2%', '±4%', '±6% (V ∝ R³ ⇒ 3×2%!)'], a: 2 },
    ],
    extraPages: [
      {
        heading: '2. Dot/Cross Products, Rain-Umbrella & Boat Crossing Shortcut',
        body: [
          'Dot Product A·B = AB cosθ (Scalar! Zero ⊥ test!). Cross Product A×B = AB sinθ n̂ (Right-hand screw; gives Area of Parallelogram = |A×B|, Triangle = ½|A×B|!).',
          'Horizontal Projectile from Height H tower: Time to hit ground t = √(2H/g) depends ONLY on tower height H (totally independent of horizontal throw speed u!). Range X = u√(2H/g)!',
        ],
        solved: {
          q: 'River flows East at 3 m/s. Swimmer rows at 5 m/s in still water across a 200 m wide river. Find (a) shortest time & drift, (b) upstream angle θ for ZERO drift.',
          steps: [
            '(a) Shortest time rows straight North ⊥ bank: t_min = width / v_s = 200 / 5 = 40 s. Downstream East drift = v_r × t = 3 × 40 = 120 m.',
            '(b) Zero drift demands upstream sinθ cancels river flow: v_s sinθ = v_r ⇒ sinθ = 3/5 ⇒ θ = 37° West of North!',
          ],
          a: '(a) t_min = 40 s, Drift = 120 m East; (b) Aim 37° upstream so downstream & upstream components cancel!',
        },
        formula: 'A × B = −(B × A)   |   t_proj = √(2H/g)   |   Centripetal a_c = v²/R = ω²R',
      },
      {
        heading: '3. Relative Catch-Up, Screw Gauge / Vernier Zero Error Keys',
        body: [
          'Relative Acceleration Advantage: When TWO balls are both airborne in gravity, a_rel = g − g = ZERO! Their relative motion stays a crystal-straight constant-velocity line: Collision Time = d / v_rel!',
          'Vernier Caliper LC = 1 MSD − 1 VSD (typically 0.1 mm); Positive Zero Error MUST BE SUBTRACTED; Negative Zero Error MUST BE ADDED!',
        ],
        formula: 'Measured = Main + (VSR × LC) − (± Zero Error)   |   u_x = u cosθ (Constant)',
      },
    ],
  },

  'c11-phy-laws': {
    story:
      'Free-Body Diagram (FBD) is pure cinema honesty: put a spotlight strictly on ONE mass block, lock the rest of the world out, and ask ONLY "What actually touches me + Earth gravity?" Rope pulls (T away from block!), Floor pushes ⊥ (N), Rough floor fights sliding (f), Earth pulls down (mg). Inside an accelerating lift, add one invisible Pseudo Push (−m a_lift) and treat the lift like it’s dead still!',
    mnemonic:
      'Elevator Weight Cheat: Accelerating UP (+a) ⇒ Weighs HEAVIER m(g + a)! Accelerating DOWN (−a) ⇒ Weighs LIGHTER m(g − a)! Cable snaps (a = g down) ⇒ Apparent Weight ZERO (Weightlessness)!',
    flashcards: [
      { q: 'Gentle pull pushes 2 kg block on flat rough floor (μ = 0.5) using Force = 6 N. Wait: Friction acting is?', hint: 'Compare applied 6 N vs max possible μN!', a: 'f_max = 0.5×2×10 = 10 N. Since 6 N < 10 N, block stays stationary ⇒ Friction = 6 N (NOT 10 N!).' },
      { q: 'Spring balance sits between two equal opposite 10 kg weights over pulleys each end. Reading on scale?', hint: 'One wall holds 10g reaction while opposite pulls 10g!', a: '10 kgf (98 N) — spring balances ALWAYS measure single Tension T, NEVER 2T!' },
      { q: 'Recoil of gun vs bullet momentum conservation:', hint: 'Internal gunpowder force keeps net external force zero.', a: 'M_gun V_recoil = m_bullet v ⇒ Heavy gun recoils slowly (V = mv/M)!' },
    ],
    mistakes: [
      { wrong: 'Claiming Action & Reaction cancel each other out because F_AB = −F_BA', fix: 'Newton 3rd Law forces NEVER cancel because they act on TWO DIFFERENT BODIES (one pushes wall, wall pushes you)!' },
      { wrong: 'Using μ_s N unconditionally even before the block starts slipping', fix: 'Static friction is SELF-ADJUSTING: f_s = F_applied until F exceeds f_max = μ_s N!' },
    ],
    practice: [
      { q: 'Angle of Repose α equals 30° when block just slides down incline. Coefficient of static friction μ_s is:', opts: ['1/√3 (tan 30°)', '√3', '0.5'], a: 0 },
      { q: 'Mass m hangs on string inside car accelerating right at a. String makes angle θ backward with vertical:', opts: ['sinθ = a/g', 'tanθ = a/g', 'cosθ = a/g'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Pulley Constraints, Connected Blocks & Wedge Equilibrium',
        body: [
          'Connected Blocks Shortcut: Find system acceleration FIRST treating whole chain as one super-mass: a_sys = (F_push − Resistances) / (m₁ + m₂ + m₃)! Then isolate the LAST tail block to snag exact Contact Force / Tension in 1 line!',
          'Angle of Friction λ equals Angle of Repose α: tan α = μ_s! Pulling a lawn-roller at upward angle θ REDUCES Normal N = mg − F sinθ → EASIER than pushing (mg + F sinθ)!',
        ],
        solved: {
          q: 'Blocks 2 kg, 3 kg, 5 kg connected by strings are pulled across smooth table by 30 N on the 5 kg lead block. Find Tension between 2 kg and 3 kg.',
          steps: [
            'Total mass = 2 + 3 + 5 = 10 kg ⇒ Common system acceleration a = 30 / 10 = 3 m/s².',
            'Isolate tail 2 kg block alone: only forward pull on it is Tension T₁!',
            'T₁ = m_tail × a = 2 × 3 = 6 N!',
          ],
          a: 'a = 30/(2+3+5) = 3 m/s² ⇒ Tension T₁ pulling 2 kg block = 2 × 3 = 6 N!',
        },
        formula: 'T_string(Atwood) = 2m₁m₂g/(m₁+m₂)   |   N_lift = m(g ± a)   |   Pull N = mg − Fsinθ',
      },
      {
        heading: '3. Banking of Circular Roads + Variable Mass Rocket Thrust',
        body: [
          'Zero-wear optimum speed on frictionless banked curve tanθ = v²/Rg ⇒ v_opt = √(Rg tanθ). Friction helps both ways: max safe speed raises numerator (+μ), reduces denominator (−μ)!',
          'Rocket Propulsion Thrust F = u_rel (dm/dt) − mg!',
        ],
        formula: 'v_max(banked) = √[Rg(μ + tanθ)/(1 − μ tanθ)]   |   Impulse J = Δp = F_avg Δt',
      },
    ],
  },

  'c11-phy-wep': {
    story:
      'Energy is Physics’ unbreakable Gold Account: cash moves silently from Spring Compression (½kx²) → Moving Speed (½mv²) → Hill Height (mgh) without losing a single paisa — EXCEPT when sneaky Friction steals tax as thermal heat (−μmgd)! Work-Energy Theorem ΣW = ΔK works ALWAYS, even on curvy rollercoasters where forces bend constantly!',
    mnemonic:
      'Vertical String Circle Magic Numbers: Top = √(1 gR), Middle = √(3 gR), Bottom = √(5 gR) — simply odd squares 1 → 3 → 5! Massless Rod needs ZERO at Top (can invert quietly at 0 speed ⇒ Bottom = √4gR)!',
    flashcards: [
      { q: 'Momentum of body jumps +100% (Doubles). Kinetic Energy jumps by what %?', hint: 'K = p² / 2m ⇒ Doubling p makes p² = 4×!', a: 'K becomes 4× original ⇒ +300% INCREASE! (Never say +100%!)' },
      { q: 'Spring (constant k) is sliced cleanly into 3 EQUAL thirds. Spring constant of each third:', hint: 'Shorter coil is STIFFEr: k ∝ 1 / L!', a: '3k! Each 1/3 piece is 3× stiffer! Series splits 1/k_eff = Σ(1/k); Parallel adds k_eff = Σk!' },
      { q: 'Heavy truck & tiny rubber ball suffer 1D elastic head-on collision (ball at rest). Ball rebounds at:', hint: 'Huge M hitting tiny m bounces m forward twice as fast as truck!', a: 'Approximately 2u (DOUBLE the truck’s velocity)! Truck barely slows!' },
    ],
    mistakes: [
      { wrong: 'Using ΔK = ½m(Δv)² instead of ½m(v₂² − v₁²)', fix: 'Kinetic Energy changes by DIFFERENCE OF SQUARES ½m(v₂² − v₁²), NOT square of difference!' },
      { wrong: 'Assuming Force F = +dU/dx in Potential wells', fix: 'F = −dU/dx ALWAYS! Stable equilibrium sits at Potential ENERGY MINIMUM (d²U/dx² > 0); Unstable sits at hill PEAK!' },
    ],
    practice: [
      { q: 'A 2 kg ball drops 10 m and bounces back 2.5 m off flat floor. Coefficient of restitution e:', opts: ['0.25', '0.5 (√[h₂/h₁]!)', '0.75'], a: 1 },
      { q: 'Constant force F delivers constant Power P to car from rest. Velocity v grows with time t as:', opts: ['v ∝ t', 'v ∝ √t', 'v ∝ t²'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Vertical Circular Slack Condition + Bouncing Ball Infinite Geometric Series',
        body: [
          'Why String goes slack strictly between Middle (θ=90°) & Top: Between 90° and 180°, mg cosφ pulls inward cancelling Tension while speed drops — string goes slack when T drops to 0 BEFORE velocity stops!',
          'Infinite Bounce Distance: Ball dropped from H rebounds to e²H per bounce ⇒ Total Distance S = H[(1 + e²)/(1 − e²)]! Total Time = √(2H/g)[(1 + e)/(1 − e)]!',
        ],
        solved: {
          q: 'Chain of mass M and length L hangs 1/3 off edge of smooth table. Find minimum work to pull hanging part back onto table.',
          steps: [
            'Hanging length = L/3 ⇒ Hanging mass = M/3.',
            'Center of mass of uniform hanging tail lies at half its length below table: y_cm = (L/3) / 2 = L/6.',
            'Work W = (m_hang) g (y_cm) = (M/3) × g × (L/6) = MgL / 18! (General 1/n rule: MgL / 2n²!)',
          ],
          a: 'W = m_hang · g · y_cm = (M/3)·g·(L/6) = MgL / 18!',
        },
        formula: 'Hanging Chain W = MgL/(2n²)   |   K = p²/2m   |    Oblique Collision: Tangential v unchanged',
      },
      {
        heading: '3. Conservative vs Non-Conservative Work & Equilibrium Well Graphs',
        body: [
          'Conservative Forces (Gravity, Electrostatic, Ideal Spring): Closed-loop Work = ZERO; Work depends purely on End Positions!',
          'Non-Conservative (Friction, Viscous Drag): Closed-loop Work ≠ 0 (loses heat)!',
        ],
        formula: 'Constant Power Fv = P ⇒ v = √(2Pt/m)   |   Spring Work (x₁ → x₂) = ½k(x₂² − x₁²)',
      },
    ],
  },

  'c11-phy-rotgrav': {
    story:
      'Think of Angular Motion as pure Rotational Twin of Linear Motion: just replace Mass m → Moment of Inertia I ("How far out weights spread from axle!"), Force F → Torque τ = r × F ("Door handle near edge opens easiest!"), Velocity v → ω, Momentum p → L = Iω! Down a ramp, whoever packs mass closest to axle (Solid Sphere I = ⅖mR²) accelerates FIRST and wins the race regardless of mass or size!',
    mnemonic:
      'Downhill Rolling Winners (Best → Slowest): Solid Sphere (⅖ = 0.4) > Solid Cylinder/Disc (½ = 0.5) > Hollow Sphere (⅔ = 0.67) > Ring/Hoop (1.0)! Thermal Escape: v_esc = √2 × v_orb (11.2 vs 7.9 km/s)!',
    flashcards: [
      { q: 'If Earth suddenly shrinks to HALF radius keeping Mass same, day length (24 hr) becomes:', hint: 'Angular Momentum L = Iω = (⅖MR²)(2π/T) conserved!', a: 'I shrinks to (½)² = 1/4 ⇒ T shrinks to 24 / 4 = 6 Hours!' },
      { q: 'Geostationary Satellite exact height & period orbiting Earth:', hint: 'Matches Earth rotation West → East above Equator!', a: 'Period T = 24 Hours, Height h ≈ 35,800 km (~6.6 R_E from Earth center)!' },
      { q: 'Why are Railway I-girders shaped like "I" and Water droplets spherical?', hint: 'Stress concentration vs Surface Tension minimal area!', a: 'I-shape saves weight keeping huge neutral-axis strength; Surface Tension minimizes surface area into a sphere!' },
    ],
    mistakes: [
      { wrong: 'Using Perpendicular Axis Theorem I_z = I_x + I_y on a Solid Sphere or Cylinder!', fix: 'Perpendicular Axis I_z = I_x + I_y works STRICTLY for FLAT 2D LAMINAS (Disc, Ring, Square plate — NEVER 3D spheres/cylinders!)' },
      { wrong: 'Plugging Celsius directly into Carnot η = 1 − T₂/T₁ or PV = nRT', fix: 'ALL Thermo formulas strictly require KELVIN (T_K = °C + 273.15)! Wait: temperature DIFFERENCE ΔT gives identical K & °C!' },
    ],
    practice: [
      { q: 'Solid sphere rolls without slipping on flat floor. What fraction of total kinetic energy is Rotational K_rot / K_total?', opts: ['2/7 (Recall β = ⅖ ⇒ β/(1+β)!)', '2/5', '1/2'], a: 0 },
      { q: 'Two soap bubbles radii 2 cm & 4 cm form. Excess pressure inside SMALLER bubble compared to bigger one:', opts: ['Half (0.5×)', 'DOUBLE (ΔP = 4T/r ⇒ smaller bubble pushes harder!)', 'Equal'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Gravitation, Stress-Strain Young’s Modulus & Bernoulli Fluids',
        body: [
          'Gravity inside tunnel through Earth center performs exact SHM with Time Period T = 2π√(R/g) ≈ 84.6 Minutes! Binding Energy = GMm / (2r).',
          'Fluids Bernoulli: P + ½ρv² + ρgh = Constant (High speed air over Airplane Wing / spinning cricket ball = LOW Pressure → Lift / Magnus Swing!). Terminal velocity in viscous oil v_t ∝ r²!',
          'First Law Thermo ΔQ = ΔU + ΔW: Isothermal (ΔU = 0 ⇒ Q = W), Adiabatic (Q = 0 ⇒ ΔU = −W), Isochoric (ΔW = 0 ⇒ Q = n C_v ΔT).',
        ],
        solved: {
          q: 'A Carnot engine operates between 327°C and 27°C absorbing 600 J heat from source. Find Efficiency η and Work done per cycle.',
          steps: [
            'Convert BOTH temperatures strictly to Kelvin: T₁ = 327 + 273 = 600 K; T₂ = 27 + 273 = 300 K.',
            'Efficiency η = 1 − T₂/T₁ = 1 − 300/600 = 0.5 (50%!).',
            'Work output W = η × Q₁ = 0.5 × 600 = 300 J (remaining 300 J rejected to cold sink!).',
          ],
          a: 'T₁ = 600 K, T₂ = 300 K ⇒ η = 50% ⇒ Useful Work = 300 J!',
        },
        formula: 'Rolling: K_rot/K_tot = k²/(k²+R²)   |   Standing Wave Fundamental: Open Pipe v/2L · Closed v/4L (Odd Harmonics!)',
      },
      {
        heading: '3. SHM Phase, Pendulum in Lift & Doppler / Organ Pipe Keys',
        body: [
          'Spring-block SHM: T = 2π√(m/k) — stays COMPLETELY UNCHANGED on Moon or inside falling lift! Pendulum T = 2π√(L/g) stops oscillating (T → ∞) in space/free-fall!',
          'Beat Frequency = |f₁ − f₂|. Filing a tuning fork THINS prong raising f; loading wax weighs tip down LOWERING f!',
        ],
        formula: 'SHM Max Vel v_max = ωA (at Mean x=0)   |   Max Accel a_max = ω²A (at Extreme x=±A)',
      },
    ],
  },

  'c11-chem-moleatom': {
    story:
      'A Mole (6.022 × 10²³) is just a "Chemistry Dozen" scaled huge so tiny invisible atoms weigh readable Gram numbers on our lab scale! Meanwhile, Quantum Numbers (n, l, m, s) are a Hostel Address for every electron: n = Floor, l = Wing Shape (s=0 Room, p=1 Dumbbell, d=2 Double, f=3), m = Exact Room Number, and s = Top (+½) vs Bottom (−½) Bunk!',
    mnemonic:
      'Orbital Angular Nodes = l (Radial Nodes = n − l − 1; Total = n − 1)! Hund & Aufbau Exception VIPs: Cr(24) = [Ar] 3d⁵4s¹ (Half-filled calm!) & Cu(29) = [Ar] 3d¹⁰4s¹ (Full-filled)!',
    flashcards: [
      { q: 'Molarity (M) vs Molality (m): Which NEVER changes when lab temperature rises from 20°C → 50°C?', hint: 'Volume expands on heating; Mass never moves!', a: 'Molality (m = moles/kg solvent) and Mole Fraction (χ) stay Temperature-INDEPENDENT!' },
      { q: 'For 4d orbital, calculate Radial Nodes, Angular Nodes & (n + l) energy score:', hint: 'd subshell always has l = 2!', a: 'Radial = 4 − 2 − 1 = 1; Angular = 2; Total = 3! (n + l) = 4 + 2 = 6!' },
      { q: 'Limiting Reagent Shortcut when 10 g H₂ reacts with 64 g O₂ forming H₂O:', hint: 'Divide given moles by balanced stoichiometric coefficient!', a: 'Moles H₂ = 10/2 = 5 (÷2 = 2.5); Moles O₂ = 64/32 = 2 (÷1 = 2) ⇒ O₂ smaller ⇒ O₂ Limits! Water = 2×2 = 4 mol = 72 g!' },
    ],
    mistakes: [
      { wrong: 'Filling 4s after 3d when ionising Cr or Fe → Cr³⁺ / Fe²⁺!', fix: 'Remove outer shell 4s electrons FIRST whenever creating transition-metal cations! Fe = [Ar]3d⁶4s² ⇒ Fe²⁺ = [Ar]3d⁶4s⁰!' },
      { wrong: 'Skipping density M conversion m = (1000 M)/(1000d − M·M_solute)', fix: 'Watch unit grams vs kg carefully: Molality divides strictly by Solvent Mass in kg (NOT Solution Mass)!' },
    ],
    practice: [
      { q: 'Ratio of Bohr 2nd orbit radius to 1st orbit radius inside Hydrogen atom (rₙ = 0.529 n²/Z Å):', opts: ['2 : 1', '4 : 1', '1 : 4'], a: 1 },
      { q: 'How many orbitals can exist inside Shell n = 3 (s + p + d total)?', opts: ['3', '9 (= n²!)', '18'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Bohr H-Atom Radii/Energy, de Broglie & Heisenberg Uncertainty Proofs',
        body: [
          'Bohr Equations (Z = Atomic No.): rₙ = 0.529 n²/Z Å | vₙ = 2.18×10⁶ Z/n m/s | Eₙ = −13.6 Z²/n² eV/atom!',
          'Spectral Series in H-Atom: Lyman (n₁=1, UV), Balmer (n₁=2, VISIBLE!), Paschen (n₁=3, IR). Max spectrum lines jumping n → 1 = n(n − 1)/2!',
          'Heisenberg Uncertainty Δx · Δp ≥ h / (4π) kills fixed Bohr circular orbits for microscopic electrons!',
        ],
        solved: {
          q: '49 g H₂SO₄ dissolves in water making 250 mL solution (density = 1.196 g/mL). Calculate Molarity (M) & Molality (m).',
          steps: [
            'Moles H₂SO₄ = 49 / 98 = 0.50 mol. Volume = 0.25 L ⇒ Molarity M = 0.50 / 0.25 = 2.0 M.',
            'Solution Mass = V × d = 250 × 1.196 = 299 g. Solvent (Water) Mass = 299 − 49 = 250 g = 0.25 kg!',
            'Molality m = 0.50 mol / 0.25 kg = 2.0 m!',
          ],
          a: 'Molarity = 2.0 M; Water mass = 299 − 49 = 250 g = 0.25 kg ⇒ Molality = 2.0 m!',
        },
        formula: '1/λ = R_H Z²[1/n₁² − 1/n₂²]   |   Max e⁻ in shell = 2n²   |   λ = h / mv',
      },
      {
        heading: '3. Empirical Formula + Photoelectric Cutoff + Quantum Rules',
        body: [
          'Empirical Formula Table: Write % mass → Divide by Atomic Mass → Divide all by Smallest value → Multiply whole row for integers!',
          'Pauli Exclusion: NO two electrons inside one atom share all 4 identical Quantum numbers (max 2 e⁻ per orbital with Opposite spins ↑↓!).',
        ],
        formula: '1−3−5 Orbital Counts (s,p,d)   |   Radial Nodes = n − l − 1',
      },
    ],
  },

  'c11-chem-bonding': {
    story:
      'Think of VSEPR Shapes like tying 2 to 6 inflated balloons at one central knot: Balloons naturally shove as far apart as 3D space allows! Lone Pairs are EXTRA FAT CHUBBY balloons — they hog more corner room than slender Bond Pairs, squeezing H₂O down from 109.5° Tetrahedral straight to 104.5° Bent!',
    mnemonic:
      'STERIC NUMBER H = ½[V + M − C + A] (Valence + H/Halogens − Cation + Anion)! MOT Paramagnetic Twins up to 14 e⁻: B₂(10 e⁻) & O₂(16 e⁻) are Paramagnetic! Bond Order 3.0 = N₂, CO, NO⁺, CN⁻!',
    flashcards: [
      { q: 'Predict Hybridisation & Shape of XeF₄ cleanly using H formula:', hint: 'Xe = 8 valence + 4 Monovalent F ⇒ H = ½(8+4) = 6!', a: 'H = 6 (sp³d²) with 4 Bond + 2 Lone Pairs (opposite top/bottom) ⇒ SQUARE PLANAR (90°)!' },
      { q: 'Why does o-Nitrophenol steam-distil easily while p-Nitrophenol boils MUCH higher?', hint: 'Intramolecular vs Intermolecular Hydrogen Bonding!', a: 'ortho chelates within itself (Intramolecular H-bond); para links huge chains across neighbors (Intermolecular H-bond)!' },
      { q: 'Arrange Bond Stability cleanly: O₂⁺, O₂, O₂⁻, O₂²⁻:', hint: 'Compute MOT Bond Order: 2.5, 2.0, 1.5, 1.0!', a: 'O₂⁺ (2.5) > O₂ (2.0) > O₂⁻ (1.5) > O₂²⁻ (1.0) — Higher Bond Order = Shorter, Stronger Bond!' },
    ],
    mistakes: [
      { wrong: 'Claiming NH₃ has greater Dipole Moment than NF₃ wrong way around', fix: 'Wait: NH₃ (1.47 D) >> NF₃ (0.24 D)! Because in NH₃, N pulls H bonds UP aiding lone pair; in NF₃, F pulls DOWN cancelling lone pair!' },
      { wrong: 'Putting π2p higher than σ2p for N₂ / C₂ / B₂', fix: 'Up to 14 electrons (B₂, C₂, N₂), s−p mixing pushes σ2p ABOVE π2p! Above 14 (O₂, F₂), σ2p sits LOWER!' },
    ],
    practice: [
      { q: 'Pair sharing IDENTICAL Linear shape (2 bonds + 3 lone pairs or 0 lone pairs):', opts: ['I₃⁻ and CO₂ (both Linear 180°!)', 'SO₂ and H₂O', 'SF₄ and CH₄'], a: 0 },
      { q: 'Fajans Rule says max Covalent Character in Lithium halides belongs to:', opts: ['LiF', 'LiCl', 'LiI (Largest polarisable I⁻ anion!)'], a: 2 },
    ],
    extraPages: [
      {
        heading: '2. Complete VSEPR Master Chart (SN 2–7) + Dipole Cancellation',
        body: [
          'SN 4 (sp³): 4B+0L = Tetrahedral (CH₄, 109.5°); 3B+1L = Trigonal Pyramidal (NH₃, 107°); 2B+2L = Bent (H₂O, 104.5°).',
          'SN 5 (sp³d): 5B = Trigonal Bipyramidal (PCl₅ — remember Axial bonds LONGER & weaker than Equatorial!). 4B+1L = Seesaw (SF₄); 3B+2L = T-shaped (ClF₃); 2B+3L = Linear (XeF₂, I₃⁻ — lone pairs ALWAYS sit on spacious Equatorial triangles!).',
          'Symmetrical μ = 0 Trap: CO₂, BF₃, CH₄, CCl₄, PCl₅, SF₆, XeF₄ all have polar bonds that cancel identically to μ = 0!',
        ],
        solved: {
          q: 'Why does PCl₅ show two different P−Cl bond lengths while SF₆ has all 6 S−F bonds equal?',
          steps: [
            'PCl₅ is sp³d Trigonal Bipyramidal: 2 Axial Cl atoms suffer repulsion from 3 equatorial 90° bond pairs (stronger repulsion stretches Axial bonds slightly LONGER to 240 pm vs 202 pm equatorial!).',
            'SF₆ is sp³d² Octahedral: ALL 6 positions sit completely symmetrically equivalent at identical 90° angles ⇒ ALL 6 S−F bonds identical!',
          ],
          a: 'PCl₅ Axial bonds face 3×90° repulsions (longer, breaks first on Δ → PCl₃ + Cl₂!); Octahedral SF₆ has 6 symmetric 90° positions!',
        },
        formula: 'Bond Order = ½(N_b − N_a)   |   % Ionic Char ≈ 16|ΔEN| + 3.5(ΔEN)²',
      },
      {
        heading: '3. MOT Energy Ordering + Resonance Bond Order',
        body: [
          'Resonance Bond Order = Total Bonds in all links / Resonating structures: Carbonate CO₃²⁻ = (1+1+2)/3 = 1.33; Benzene = 1.5; Phosphate PO₄³⁻ = 1.25!',
          'C₂ Molecule Secret (NEET Trap!): C₂ (12 e⁻) contains ONLY TWO π bonds (ZERO σ bond!) in π2px² = π2py²!',
        ],
        formula: 'O₂⁺ (BO 2.5) > O₂ (2.0) > O₂⁻ (1.5) > O₂²⁻ (1.0)   |   Fajans: Small Cation + Big Anion = Covalent',
      },
    ],
  },

  'c11-chem-thermo': {
    story:
      'Think of Equilibrium & Le Chatelier as a moody stubborn seesaw: dump MORE reactant left → seesaw tilts right making more product! Squeeze pressure high → seesaw escapes toward FEWER Gas Molecules (smaller Δn_g side)! Add an Acid to a Buffer solution → weak salt sponge swallows H⁺ cleanly so pH refuses to budge!',
    mnemonic:
      'GIBBS SIGN CHART: ΔH (−), ΔS (+) ⇒ ΔG ALWAYS Negative (Spontaneous EVERY Temp)! ΔH (+), ΔS (−) ⇒ NEVER Spontaneous! And Exothermic = HATES Heat (raise T pushes Backwards; Endothermic LOVES Heat)!',
    flashcards: [
      { q: 'Why does adding an Inert Gas at CONSTANT VOLUME have ZERO effect on Equilibrium?', hint: 'Partial pressures & molar concentrations stay identical!', a: 'Adding inert gas at constant V changes zero active concentrations/moles/L ⇒ Q_c stays = K_c!' },
      { q: 'Find conjugate Base of H₂O and conjugate Acid of NH₃:', hint: 'Conjugate Base = lose H⁺; Conjugate Acid = gain H⁺!', a: 'H₂O → OH⁻ (conj. Base); NH₃ → NH₄⁺ (conj. Acid)! Notice H₂O & HCO₃⁻ are Amphoteric!' },
      { q: 'Relationship between K_p & K_c for PCl₅(g) ⇌ PCl₃(g) + Cl₂(g):', hint: 'Δn_g = n_prod − n_react = (1+1) − 1 = +1!', a: 'K_p = K_c (RT)¹! Raising Pressure pushes equilibrium BACKWARDS towards 1 gas mole (PCl₅)!' },
    ],
    mistakes: [
      { wrong: 'Including Pure Solids or Pure Liquid H₂O inside K_c / K_p expression', fix: 'Active mass of PURE SOLIDS & PURE LIQUIDS equals 1 — NEVER write CaCO₃(s) or CaO(s) inside K!' },
      { wrong: 'Using Chemistry Work Sign (+PΔV) instead of −P_ext ΔV', fix: 'IUPAC Chemistry Convention: Work ON gas = +ve, Expansion BY gas = −ve: ΔU = q + w with w = −P_ext(V₂ − V₁)!' },
    ],
    practice: [
      { q: 'At pH = 4 vs pH = 2, Hydrogen ion concentration [H⁺] at pH 2 is:', opts: ['2 times higher', '100 times HIGHER (10⁻² vs 10⁻⁴!)', '10 times'], a: 1 },
      { q: 'Hess’s Law of Constant Heat Summation relies directly on:', opts: ['Enthalpy H being a State Function!', 'Temperature', 'Catalyst speed'], a: 0 },
    ],
    extraPages: [
      {
        heading: '2. Hess’s Law Bond Enthalpies, Buffers & Salt Hydrolysis pH',
        body: [
          'Bond Enthalpy Formula (Trap Guard!): ΔH_rxn = Σ Bond Enthalpies (REACTANTS) − Σ Bond Enthalpies (PRODUCTS)! (Whereas Δ_f H subtracts Products − Reactants!)',
          'Acidic Buffer (CH₃COOH + CH₃COONa): pH = pKₐ + log([Salt]/[Acid]). Equal concentrations give pH = pKₐ cleanly!',
          'Common-Ion Effect lowers solubility (adding NaCl precipitates pure AgCl sharply via K_sp = [Ag⁺][Cl⁻])!',
        ],
        solved: {
          q: 'If K_sp of Mg(OH)₂ is 4 × 10⁻¹², find its Molar Solubility s in pure water and pH of saturated solution.',
          steps: [
            'Mg(OH)₂ ⇌ Mg²⁺(s) + 2OH⁻(2s) ⇒ K_sp = (s)(2s)² = 4s³.',
            '4s³ = 4 × 10⁻¹² ⇒ s³ = 10⁻¹² ⇒ s = 10⁻⁴ M!',
            '[OH⁻] = 2s = 2 × 10⁻⁴ M ⇒ pOH = −log(2×10⁻⁴) = 4 − 0.30 = 3.70 ⇒ pH = 14 − 3.70 = 10.30!',
          ],
          a: 'K_sp = 4s³ ⇒ s = 10⁻⁴ M, [OH⁻] = 2×10⁻⁴ M ⇒ pOH = 3.7 ⇒ pH = 10.3!',
        },
        formula: 'K_sp Types: AB → s²   |   AB₂ → 4s³   |   AB₃ → 27s⁴   |   ΔG° = −2.303RT log K',
      },
      {
        heading: '3. Conjugate Acid-Base + Buffer & Salt pH Quick Table',
        body: [
          'Strong Acid + Weak Base Salt (NH₄Cl): Hydrolysis leaves solution ACIDIC (pH < 7). Weak Acid + Strong Base (CH₃COONa, Na₂CO₃): ALKALINE (pH > 7)! Strong + Strong (NaCl): Neutral (pH = 7)!',
        ],
        formula: 'pH + pOH = 14 (298 K)   |   Kₐ × K_b = K_w = 10⁻¹⁴   |   H_rev = −H_fwd',
      },
    ],
  },

  'c11-chem-goc': {
    labId: 'organic',
    story:
      'Think of Organic Stability like sharing a heavy 50 kg backpack among friends: if positive charge (+) or negative charge (−) sits trapped on ONE tiny atom, it panics & breaks fast! Resonance lets 4–6 friends pass the backpack smoothly round a ring (HUGE Stability!), while Hyperconjugation lets neighboring α-C−H bonds chip in!',
    mnemonic:
      'Acid Strength Law: Strongest Acid makes Weakest, HAPPIEST Conjugate Base! SIR & +M/-M Order: Benzoic > Phenol > Alcohol; −NO₂ (Acid Up!) · −CH₃/−OCH₃ (Acid Down!)!',
    flashcards: [
      { q: 'Why is Cyclopentadienyl anion (6 π e⁻ ring) ultra-stable & strongly Aromatic?', hint: 'Count Hückel (4n+2) π electrons!', a: 'Planar cyclic conjugated ring with 6 π electrons (4×1 + 2 = 6, Hückel n=1)!' },
      { q: 'Order Carbocations cleanly: (CH₃)₃C⁺, PhCH₂⁺, (CH₃)₂CH⁺, CH₃⁺!', hint: 'Resonance > 9 α-H > 6 α-H > 0 α-H!', a: 'PhCH₂⁺ (Resonance!) ≈ (CH₃)₃C⁺ (9 α-H!) > (CH₃)₂CH⁺ (6 α-H) > CH₃⁺!' },
      { q: 'IUPAC Numbering Tie-Breaker between Double Bond (=) vs Triple Bond (≡) at exact equal distance:', hint: 'Alphabet wins when symmetric!', a: 'Double bond (-ene) wins LOWER locant number when symmetrically placed from ends! (Otherwise lowest first point of difference wins!).' },
    ],
    mistakes: [
      { wrong: 'Applying Meta-directing vs Ortho/Para blindly on Aniline / Haloarenes', fix: 'Haloarenes (−Cl, −Br) DEACTIVATE ring (−I > +M) yet still direct Ortho/Para via +M lone pairs! −NO₂, −CN, −CHO deactivate & direct META!' },
      { wrong: 'Forgetting Tautomerism requires at least ONE α-Hydrogen on C next to C=O', fix: 'Keto-Enol Tautomerism switches α-H onto Oxygen — fails if α-C lacks H!' },
    ],
    practice: [
      { q: 'Count α-Hydrogens stabilising CH₃−CH⁺−CH₂−CH₃ (2° butyl carbocation):', opts: ['3', '5 (3 from CH₃ + 2 from CH₂)', '6'], a: 1 },
      { q: 'Strongest Acid among Phenol, Ethanol, Acetic Acid, Water:', opts: ['Phenol', 'Acetic Acid (CH₃COOH · Equal COO⁻ Resonance!)', 'Ethanol'], a: 1 },
    ],
    extraPages: [
      {
        heading: '3. Purification, Chromatography & Lassaigne Elemental Detection (Practical)',
        body: [
          'Lassaigne Sodium Fusion Extract converts covalent N, S, Halogens into ionic NaCN, Na₂S, NaX!',
          'Nitrogen gives Prussian Blue Fe₄[Fe(CN)₆]₃; Sulphur gives Violet with Sodium Nitroprusside! Both N + S together form Blood-Red Fe(SCN)₃!',
          'Chromatography (Rf) separates pigments; Steam Distillation separates volatile o-Nitrophenol from p-Nitrophenol; Vacuum Distillation cleans high-BP Glycerol!',
        ],
        formula: 'Rf = Dist_substance / Dist_solvent   |   Kjeldahl %N = (1.4 × M × V) / m',
      },
    ],
  },

  'c11-chem-hydrocarbons': {
    labId: 'organic',
    story:
      'Alkanes are sleepy couch potatoes (only Sunlight Free Radicals wake them!). Alkenes/Alkynes hold exposed π electron clouds above/below C=C — inviting greedy Electrophiles (H⁺, Br₂, O₃) like bees to honey! Benzene has a royal 6-π Aromatic shield: instead of breaking its ring (Addition), it kicks out one H⁺ politely keeping its aromatic crown intact (EAS)!',
    mnemonic:
      'ANTI-MARKOVNIKOV PEROXIDE WORKS STRICTLY FOR HBr ONLY ("No HCl, No HI!"). Ozonolysis Instant Trick: Snip C=C clean in half with scissors and glue "=O" onto both cut ends!',
    flashcards: [
      { q: 'Convert Ethyne (HC≡CH) straight to Benzene in 1 step & to Acetone in 2 steps:', hint: 'Red hot Fe 873 K vs Propyne + HgSO₄!', a: '3 HC≡CH —Red hot Fe/873K→ Benzene! And CH₃C≡CH —HgSO₄/H₂SO₄→ Acetone!' },
      { q: 'Why does Staggered Ethane defeat Eclipsed Ethane by 12.5 kJ/mol?', hint: 'Torsional strain between C−H electron clouds.', a: 'Maximum 60° dihedral separation in Staggered lowers C−H electron bond-pair Torsional repulsion cleanly!' },
      { q: 'Test distinguishing Ethene vs Ethyne immediately in lab:', hint: 'Terminal C≡C−H sp Carbon is acidic!', a: 'Ethyne forms White Silver Acetylide ppt with Tollens (AgNO₃+NH₄OH) & Red Cu₂C₂ ppt; Ethene shows ZERO reaction!' },
    ],
    mistakes: [
      { wrong: 'Using H₂O₂ peroxide expecting Anti-Markovnikov addition with HCl or HI', fix: 'Thermodynamics fails for HCl & HI radical propagation steps — Anti-Markovnikov Kharasch applies ONLY to HBr!' },
      { wrong: 'Giving Wurtz Product propane cleanly from CH₃Cl + C₂H₅Cl', fix: 'Mixed halides in Wurtz yield messy 3-alkane soup (Ethane + Propane + Butane); use Corey-House R₂CuLi for odd chains!' },
    ],
    practice: [
      { q: 'Ozonolysis (O₃ + Zn/H₂O) of 2-Methylbut-2-ene yields:', opts: ['Propanone + Ethanal cleanly!', '2 mol Ethanal', 'Formaldehyde only'], a: 0 },
      { q: 'Catalyst converting Benzene + Cl₂ in DARK vs SUNLIGHT:', opts: ['Anhy. FeCl₃ (Chlorobenzene) vs hν/UV (Gammaxene BHC C₆H₆Cl₆)', 'Both give C₆H₅Cl', 'NaOH vs H₂SO₄'], a: 0 },
    ],
    extraPages: [],
  },

  'c11-math-setscomp': {
    story:
      'Think of Complex Numbers (x + iy) as turning the flat 1D number road into a 2D Treasure Map: multiplying by "i" isn’t scary math magic — it literally turns your direction arrow 90° COUNTER-CLOCKWISE! Multiply by i twice (i²) → turns 180° straight backwards = −1! Four turns (i⁴) spins 360° home = +1!',
    mnemonic:
      'MODULUS INEQUALITY GATE: |x| ≤ a ⇒ Inside Cage [−a, +a] ("AND")! |x| ≥ a ⇒ Outside Wings (−∞, −a] ∪ [a, ∞) ("OR")! Cube Roots of Unity: 1 + ω + ω² = 0 and ω³ = 1!',
    flashcards: [
      { q: 'Evaluate i¹⁰³ + i¹⁰⁴ + i¹⁰⁵ + i¹⁰⁶ in 2 seconds:', hint: 'Sum of ANY 4 consecutive powers of i!', a: 'ZERO ALWAYS! Any 4 consecutive powers of i vanish cleanly (1 + i − 1 − i = 0)!' },
      { q: 'Simplify (1 + i) / (1 − i) and Argument of (−1 − i√3):', hint: 'Rationalise bottom vs Quadrant III θ = −(π − α)!', a: '(1+i)/(1−i) = i! Point (−1, −√3) sits in Quad III ⇒ Arg = −2π/3!' },
      { q: 'Domain of f(x) = 1 / √(9 − x²):', hint: 'Denominator must stay STRICTLY > 0!', a: '9 − x² > 0 ⇒ x ∈ (−3, +3) OPEN interval (excludes ±3 zero denominator!).' },
    ],
    mistakes: [
      { wrong: 'Claiming √a × √b = √(ab) when BOTH a and b are negative!', fix: 'CAREFUL! √(−4) × √(−9) = (2i)(3i) = 6i² = −6 (NOT +√36 = +6)! At least one number MUST be ≥ 0!' },
      { wrong: 'Writing Principal Argument in [0, 2π) instead of (−π, π]', fix: 'Always compute α = tan⁻¹|y/x| first, then place into Quadrant: I (+α), II (π−α), III (−(π−α)), IV (−α)!' },
    ],
    practice: [
      { q: 'Total number of Relations from set A (3 elements) to set B (2 elements):', opts: ['6', '64 (= 2^(3×2)!)', '8'], a: 1 },
      { q: 'Value of (1 + ω − ω²)³ using ω³ = 1, 1+ω+ω² = 0:', opts: ['0', '−8 (since 1+ω = −ω² ⇒ (−2ω²)³ = −8ω⁶!)', '8'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Wavy Curve Method + Complex Conjugate & Modulus Algebra',
        body: [
          'Wavy Curve Inequality Golden Recipe: (1) Zero RHS; (2) Keep all leading x coefficients POSITIVE; (3) Mark critical points on number line; (4) Alternate +, − from right edge (Keep sign SAME across Even-power brackets!).',
          'Complex Shortcuts: |z₁ z₂| = |z₁| |z₂|; z · z̄ = |z|²; |z − z₀| = r draws a CIRCLE center z₀ radius r!',
        ],
        solved: {
          q: 'Find exact Modulus, Principal Argument & Polar Form of z = −1 + i√3.',
          steps: [
            'r = |z| = √[(−1)² + (√3)²] = √(1 + 3) = 2.',
            'Acute angle α = tan⁻¹|√3 / −1| = π/3. Since x < 0, y > 0 ⇒ Quadrant II!',
            'Principal Argument θ = π − α = π − π/3 = 2π/3. Polar Form: 2[cos(2π/3) + i sin(2π/3)]!',
          ],
          a: 'Modulus = 2, Quad II Argument = 2π/3 ⇒ Polar Form: 2(cos 2π/3 + i sin 2π/3).',
        },
        formula: '1 + ω + ω² = 0 (ω³=1)   |   Number of subsets = 2ⁿ   |   Wavy Curve Checks ≥ 0 cleanly!',
      },
      {
        heading: '3. Domain-Range Checklists & Complex Cube Root Geometry',
        body: [
          'Three Domain Killers: (1) Zero inside Denominator (g(x) ≠ 0), (2) Negative inside Square Root (f(x) ≥ 0), (3) Zero/Negative inside log (h(x) > 0)!',
          'Triangle Inequality: ||z₁| − |z₂|| ≤ |z₁ + z₂| ≤ |z₁| + |z₂| yields Max & Min distance between circles on Argand plane instantly!',
        ],
        formula: 'Max(|z − z₁|) = |z₁| + r   |   Min = ||z₁| − r|   |   Bijective = Injective + Surjective',
      },
    ],
  },

  'c11-math-trigpc': {
    labId: 'trig',
    story:
      'Think of Compound Trigonometry like an Orchestra: sin mixes both instruments nicely [sinA cosB + cosA sinB], while cos stays selfish keeping cosines together and flipping signs [cosA cosB − sinA sinB]! For Permutations vs Combinations: Choosing a Cricket Team of 11 players = Combination (ⁿCᵣ, order zero matter); Picking Captain + Vice-Captain = Permutation (ⁿPᵣ, seats matter)!',
    mnemonic:
      'ASTC Quadrant Wheel ("After School To College"): I = All +, II = Sin/Cosec +, III = Tan/Cot +, IV = Cos/Sec +! And Gap Method solves "No Two Girls Sit Together"; Tie Rope solves "All Vowels Sit Together"!',
    flashcards: [
      { q: 'Maximum & Minimum values of 3 sin x + 4 cos x + 7:', hint: 'Range of a sin x + b cos x is ALWAYS [−√(a²+b²), +√(a²+b²)]!', a: 'Amplitude = √(3²+4²) = 5 ⇒ Min = 7 − 5 = 2; Max = 7 + 5 = 12!' },
      { q: 'Convert rad ↔ deg & find value of sin 15° instantly:', hint: 'Use sin(45° − 30°)!', a: 'π rad = 180° (1 rad ≈ 57°16′)! sin 15° = (√3 − 1) / (2√2)!' },
      { q: 'In how many ways can 7 people sit around a Round Dinner Table?', hint: 'Fix 1 anchor person first!', a: '(7 − 1)! = 6! = 720 ways! (For symmetric pearl Necklace divide by 2: 6!/2 = 360!).' },
    ],
    mistakes: [
      { wrong: 'Double-counting identical letters when arranging "MISSISSIPPI" or "BANANA"', fix: 'ALWAYS divide n! by factorials of identical repeats: BANANA = 6! / (3! × 2!) = 60!' },
      { wrong: 'Confusing Sign on half-angle √[(1−cosθ)/2] vs Quadrant', fix: 'Check θ/2 Quadrant FIRST before choosing + or − ahead of square roots!' },
    ],
    practice: [
      { q: 'Rank of word "SMALL" (or total 5-letter distinct codes from {A,B,C,D,E} with repetition allowed):', opts: ['5⁵ = 3125', '5! = 120', '25'], a: 0 },
      { q: 'General Coefficient in Binomial (2x − 3y)¹⁰ sum of all numerical coefficients (put x=1, y=1!):', opts: ['1', '(2−3)¹⁰ = 1!', '2¹⁰'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Triple Angles, Product-to-Sum + Binomial General & Middle Terms',
        body: [
          'Must-Know Calculational Trig: 1 − cosθ = 2 sin²(θ/2); 1 + cosθ = 2 cos²(θ/2) (Halving angles solves almost every Class 11–12 limit & integral!).',
          'General Term of (a + b)ⁿ: T_(r+1) = ⁿC_r a^(n−r) b^r! Term Independent of x sets exponent of x = 0 ⇒ solves r in 2 lines!',
          'Dictionary Word Rank Trap: Count letters alphabetically ahead × (remaining)!, skip identical divides cleanly!',
        ],
        solved: {
          q: 'Evaluate Term Independent of x in expansion of (x² − 1/x)⁹.',
          steps: [
            'General Term: T_(r+1) = ⁹C_r (x²)^(9−r) (−1/x)^r = ⁹C_r (−1)^r x^(18 − 2r − r) = ⁹C_r (−1)^r x^(18 − 3r).',
            'Set power of x = 0: 18 − 3r = 0 ⇒ r = 6 (7th Term!).',
            'Coefficient = ⁹C₆ (−1)⁶ = ⁹C₃ = (9×8×7)/(3×2×1) = 84!',
          ],
          a: 'x^(18 − 3r) = x⁰ ⇒ r = 6 ⇒ Term 7 = +84!',
        },
        formula: 'sin3x = 3sinx − 4sin³x   |   ⁿC_r + ⁿC_(r−1) = ⁿ⁺¹C_r   |   Total Diagonals = ⁿC₂ − n',
      },
      {
        heading: '3. P&C Circular Garlands, Selection + AM-GM Peak Inequality',
        body: [
          'Selection with at least 1 item from n distinct items: 2ⁿ − 1 ways! Committee of "at least / at most" splits neatly into mutually exclusive Cases & Adds them!',
          'AM ≥ GM Golden Shortcut: For x > 0, (x + 1/x) ≥ 2 ALWAYS! (Gives minimum sum 2√ab in seconds!)',
        ],
        formula: 'sin(A+B)sin(A−B) = sin²A − sin²B   |   cos²A − sin²B = cos(A+B)cos(A−B)',
      },
    ],
  },

  'c11-math-conics': {
    story:
      'Conics are literally slicing a pointed Ice-Cream Cone with a straight blade! Slice flat parallel to bottom = Circle (e = 0)! Tilt blade gently = Ellipse (e < 1)! Slice parallel to slanted side wall = Parabola (e = 1, satellite dishes)! Slice steeper down through double cones = Hyperbola (e > 1)!',
    mnemonic:
      'Conic Eccentricity Ladder: Circle e = 0 · Ellipse e < 1 · Parabola e = 1 · Hyperbola e > 1! Focal Latus Rectum Widths: Parabola = 4a · Ellipse = 2b²/a · Hyperbola = 2b²/a!',
    flashcards: [
      { q: 'Shortest distance from origin (0, 0) to line 3x − 4y + 20 = 0:', hint: 'Plug (x₁,y₁) into |Ax+By+C| / √(A²+B²)!', a: '|0 − 0 + 20| / √(9 + 16) = 20 / 5 = 4 units!' },
      { q: 'Circle x² + y² − 6x + 8y − 11 = 0 exact Center & Radius:', hint: 'Center = (−g, −f), R = √(g² + f² − c)!', a: 'Center = (+3, −4); Radius = √(9 + 16 − (−11)) = √36 = 6 units!' },
      { q: 'In Ellipse x²/25 + y²/9 = 1, find Foci and Eccentricity e:', hint: 'c² = a² − b²!', a: 'a = 5, b = 3 ⇒ c = √(25−9) = 4 ⇒ Foci (±4, 0), e = c/a = 4/5!' },
    ],
    mistakes: [
      { wrong: 'Using c² = a² − b² for BOTH Ellipse and Hyperbola!', fix: 'CAREFUL! Ellipse subtracts (c² = a² − b², Focus INSIDE: e < 1); Hyperbola ADDS (c² = a² + b², Focus FURTHER OUT: e > 1)!' },
      { wrong: 'Forgetting to verify coefficients of x² & y² equal 1 before calling Circle R = √(g²+f²−c)', fix: 'Divide the entire equation by coeff of x² FIRST before extracting g, f, c!' },
    ],
    practice: [
      { q: 'Line x cosα + y sinα = p gives perpendicular distance from origin equal to:', opts: ['p/2', 'p (Normal Form!)', 'p tanα'], a: 1 },
      { q: 'Image (Reflection) of point (2, 5) across line y = x is:', opts: ['(−2, 5)', '(5, 2) (Just Swap x ↔ y!)', '(2, −5)'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Foot of Perpendicular, Image Reflection & Circle Diameter Form',
        body: [
          'Magical 1-Line Formula for Foot (h, k) & Mirror Image (x′, y′) of (x₁, y₁) in line ax + by + c = 0: (h − x₁)/a = (k − y₁)/b = −1 × (ax₁+by₁+c)/(a²+b²)! Double the RHS multiplier (−2× instead of −1×) gives exact Mirror Image instantly!',
          'Circle on Diameter (x₁, y₁) to (x₂, y₂): (x − x₁)(x − x₂) + (y − y₁)(y − y₂) = 0!',
        ],
        solved: {
          q: 'Find equation of Ellipse with vertices (±13, 0) and foci (±5, 0).',
          steps: [
            'Vertices lie along X-axis (±a, 0) ⇒ Major Axis horizontal with a = 13!',
            'Foci lie at (±c, 0) ⇒ c = 5. Using Ellipse identity c² = a² − b²: 25 = 169 − b² ⇒ b² = 144!',
            'Plug directly into x²/a² + y²/b² = 1 ⇒ x²/169 + y²/144 = 1!',
          ],
          a: 'a = 13, c = 5 ⇒ b² = 169 − 25 = 144 ⇒ x²/169 + y²/144 = 1!',
        },
        formula: 'Parabola y² = 4ax: Focus (a,0), Directrix x = −a   |   Parallel Lines Dist = |c₁−c₂|/√(a²+b²)',
      },
      {
        heading: '3. Line Family + Eccentricity Ratios Comparison Table',
        body: [
          'Two Lines Angle: tanθ = |(m₂ − m₁)/(1 + m₁m₂)|. Parallel m₁ = m₂; Perpendicular m₁ m₂ = −1!',
          'Vertical vs Horizontal Ellipse Check: Always locate the LARGER denominator a² — beneath x² gives Horizontal Major Axis; beneath y² gives Vertical!',
        ],
        formula: 'Ellipse Perimeter Foci Sum: PF₁ + PF₂ = 2a   |   Hyperbola: |PF₁ − PF₂| = 2a',
      },
    ],
  },

  'c11-math-calcprob': {
    story:
      'Think of Limit (lim x→a f(x)) as a Neighbour Poll: we DON’T care whether the house at x = a is locked or empty — we ONLY ask where the curve approaches smoothly from the Left doorstep (a⁻) and Right doorstep (a⁺)! Derivative f′(x) is literally the Speedometer reading at that exact instant! And Variance σ² measures how spread out scores sit around the class average!',
    mnemonic:
      'Seven Forbidden Forms ("0/0, ∞/∞, 0×∞, ∞−∞, 1^∞, 0⁰, ∞⁰"): Factor, Rationalise, Standard Limits (sinx/x → 1) OR L’Hôpital (differentiate top & bottom separately!) crush 99% limits in seconds!',
    flashcards: [
      { q: 'Evaluate lim(x→0) [sin(5x) / tan(3x)] cleanly:', hint: 'Divide numerator & denominator by x!', a: '[sin(5x)/5x × 5] / [tan(3x)/3x × 3] = 5 / 3!' },
      { q: 'What happens to Standard Deviation (σ) if Surinder Sir adds +5 Bonus Marks to EVERY student?', hint: 'Spread doesn’t move when everybody shifts right together!', a: 'Mean increases by +5, EXCEPT Standard Deviation & Variance stay UNCHANGED! (Multiplying marks by 2× doubles σ & 4× Variance!)' },
      { q: 'Two dice roll simultaneously: Probability of getting a Doublet OR Sum equal to 7:', hint: 'Are Doublets (1,1..6,6) and Sum=7 (odd!) mutually exclusive?', a: '6 doublets + 6 sums of 7 (zero overlap!) ⇒ 12/36 = 1/3!' },
    ],
    mistakes: [
      { wrong: 'Treating cos x / x as 1 when x → 0 (like sin x / x)!', fix: 'CAREFUL! At x=0, cos 0 = 1 ⇒ cos(0)/0 = 1/0 = DNE (∞)! Only sin x / x and (1 − cos x)/x² = ½ go to finite limits!' },
      { wrong: 'Forgetting (1 − cos x)/x² = 1/2 limit trap!', fix: '1 − cos x = 2 sin²(x/2) ⇒ dividing by x² gives 2×(½)² = +½!' },
    ],
    practice: [
      { q: 'Evaluate lim(x→0) [(e⁴ˣ − 1) / x]:', opts: ['1', '4', '0'], a: 1 },
      { q: 'Derivative of x / sin x at x (apply Quotient Rule):', opts: ['(sin x − x cos x) / sin²x', '1 / cos x', '(x cos x − sin x)/sin²x'], a: 0 },
    ],
    extraPages: [
      {
        heading: '2. Complete Standard Limits Toolkit + First Principle Derivative Proof',
        body: [
          'Must-Know Limits (x → 0): sin x/x = 1 · tan x/x = 1 · (1−cos x)/x² = ½ · (eˣ−1)/x = 1 · (aˣ−1)/x = ln a · ln(1+x)/x = 1 · (xⁿ−aⁿ)/(x−a) as x→a = n a^(n−1)!',
          'First Principle Recipe (Guarantee 4 Marks): Write f′(x) = lim(h→0) [f(x+h) − f(x)]/h → Combine sin(A) − sin(B) or Rationalise √(x+h) − √x → Cancel h → Put h = 0!',
        ],
        solved: {
          q: 'Find Mean & Variance of first n odd natural numbers (or dataset: 2, 4, 6, 8, 10).',
          steps: [
            'For 2, 4, 6, 8, 10: Mean x̄ = (2+4+6+8+10)/5 = 30/5 = 6.',
            'Deviations d = (xᵢ − x̄): −4, −2, 0, +2, +4. Squares d²: 16, 4, 0, 4, 16 (Sum = 40).',
            'Variance σ² = Σd² / N = 40 / 5 = 8! Standard Deviation σ = √8 = 2√2 ≈ 2.83!',
          ],
          a: 'x̄ = 6 ⇒ Variance σ² = 40/5 = 8, SD = 2√2!',
        },
        formula: 'P(A ∪ B) = P(A)+P(B)−P(A∩B)   |   Var σ² = (Σxᵢ²)/N − x̄²   |   CV = (σ/x̄)×100',
      },
      {
        heading: '3. Mutually Exclusive vs Exhaustive Events + Leap Year Birthday Trap',
        body: [
          'Leap Year 53 Sundays Trap: 366 days = 52 full weeks (364 days) + 2 leftover days! Pairs: {(Sun,Mon), (Mon,Tue), ..., (Sat,Sun)} ⇒ 2 out of 7 pairs carry Sunday ⇒ P = 2/7! Non-Leap 365 days ⇒ P = 1/7!',
        ],
        formula: 'P(neither A nor B) = 1 − P(A ∪ B)   |   Non-Leap 53 Sundays = 1/7 · Leap = 2/7',
      },
    ],
  },

  'c11-bio-diversity': {
    story:
      'Think of Evolution from Bacteria → Plant/Animal Kingdoms as upgrading Architecture! Monera lives like tiny studio tents (Zero Nuclear Wall, 70S ribosomes!). Protista builds the first proper Bedroom Wall (True Nucleus, single-cell!). Fungi builds thread-hyphae apartments eating outside food via Chitin walls. Animalia upgrades systematically: Sponges (porous tubes) → Cnidaria (stinging jelly) → Flatworms → Segmented Earthworms → Arthropods (joint legs, biggest!) → Chordates (Spine/Notochord!)!',
    mnemonic:
      'TAXONOMY ORDER: "Keep Pots Clean Or Family Gets Sick" = Kingdom · Phylum · Class · Order · Family · Genus · Species! ALGAE COLOURS: Chlorophyceae (Green, Starch) · Phaeophyceae (Brown, Laminarin/Mannitol, Fucoxanthin) · Rhodophyceae (Red, Floridean Starch, r-Phycoerythrin)!',
    flashcards: [
      { q: 'Why are Bryophytes called "Amphibians of the Plant Kingdom"?', hint: 'Need external medium for swimming antherozoids!', a: 'Live on damp soil yet strictly NEED free Water for motile sperm swimming to reach Egg for fertilisation!' },
      { q: 'Differentiate Diploblastic vs Triploblastic & Coelomate vs Pseudocoelomate:', hint: 'Recall Aschelminthes (Roundworms)!', a: 'Cnidaria/Ctenophora = Diploblastic; Platyhelminthes onward = Triploblastic! Aschelminthes = PSEUDOCOELOMATE; Annelida+ = True Coelomate!' },
      { q: 'What are Heterocysts inside Cyanobacteria (Nostoc/Anabaena) and Diatomaceous Earth?', hint: 'Atmospheric N₂ fixation vs indestructible Silica cell walls!', a: 'Heterocysts fix atmospheric N₂ via Nitrogenase; Diatoms leave soap-box Silica (SiO₂) polishing/filtration earth!' },
    ],
    mistakes: [
      { wrong: 'Calling Virus living or classifying inside Whittaker 5 Kingdoms', fix: 'Viruses, Viroids (free infectious RNA without protein coat — T.O. Diener!) & Lichens were NOT placed in Whittaker’s 5 Kingdoms!' },
      { wrong: 'Forgetting Closed Circulatory vs Open in Annelida vs Arthropoda/Mollusca', fix: 'Annelida (Earthworm) has CLOSED blood vessels; Arthropoda & Non-cephalopod Mollusca have OPEN haemocoel!' },
    ],
    practice: [
      { q: 'Water-Vascular System (Tube Feet locomotion) is the EXCLUSIVE hallmark of Phylum:', opts: ['Porifera (Canal system!)', 'Echinodermata (Starfish!)', 'Mollusca'], a: 1 },
      { q: 'Flame cells (Solenocytes) handle excretion in Platyhelminthes, whereas Earthworm uses:', opts: ['Malpighian tubules', 'Nephridia', 'Green glands'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Plant Kingdom Alternation Table (Bryo, Pterido, Gymno, Angio)',
        body: [
          'Bryophytes (Mosses/Marchantia): Dominant phase = Haploid Gametophyte! Dependent Sporophyte grows attached atop it!',
          'Pteridophytes (Ferns/Selaginella): First vascular plants (Xylem/Phloem)! Dominant phase flips to Diploid Sporophyte! Heterospory (Selaginella, Salvinia) invented Seed Habit!',
          'Gymnosperms (Pinus, Cycas): Naked seeds (NO ovary wall!), haplo-diplontic. Mycorrhiza fungi on Pinus roots; N₂-fixing Cyanobacteria in Cycas Coralloid roots!',
        ],
        solved: {
          q: 'Distinguish Fungal Classes: Phycomycetes, Ascomycetes, Basidiomycetes, Deuteromycetes (NEET Board Guarantee!).',
          steps: [
            '1) Phycomycetes (Rhizopus/Mucor): Aseptate Coenocytic mycelium!',
            '2) Ascomycetes (Sac fungi: Yeast, Aspergillus, Neurospora): Branched septate, Exogenous Conidia + Endogenous Ascospores (8/sac)!',
            '3) Basidiomycetes (Mushrooms, Puccinia rust): No asexual spores, Clamp connections, Exogenous 4 Basidiospores!',
            '4) Deuteromycetes ("Imperfect fungi" Alternaria, Trichoderma): Sexual stage UNKNOWN!',
          ],
          a: 'Coenocytic = Phyco | Endogenous Ascospore = Asco | Exogenous Basidiospore = Basidio | Zero Sex = Deutero!',
        },
        formula: '3 Chordate Traits: Notochord · Dorsal Hollow Nerve Cord · Paired Pharyngeal Gill Slits',
      },
      {
        heading: '3. Chordata Classes (Chondrichthyes vs Osteichthyes + Reptiles/Birds)',
        body: [
          'Cartilaginous Fish (Sharks): Ventral mouth, NO Air Bladder (must swim nonstop or sink!), Placoid scales, Operculum absent! Bony Fish (Rohu): Terminal mouth, Cycloid scales, Air Bladder + Operculum present!',
          'Birds (Aves): Hollow Pneumatic bones + Oil Preen gland at tail base + 4-chamber heart + Homoiothermous warm-blooded!',
        ],
        formula: 'Cyclostomata (Lamprey: 6–15 gill slits, jawless) · Mammalia (Ear Pinna, Diaphragm, Mammary Glands)',
      },
    ],
  },

  'c11-bio-biomol': {
    story:
      'Think of Cell Division MITOSIS vs MEIOSIS as Factory Expansion vs Baby Making! Cut a finger? Mitosis clones exact 2n = 46 skin cells so every copy matches cleanly! Making Sperm/Eggs? Meiosis-I pulls Homologous Pair Chromosomes apart cleanly (crossing over swaps Mom & Dad legos at Pachytene!), cutting 2n (46) down cleanly to n (23) before Fertilisation!',
    mnemonic:
      'Prophase-I Dance: "Lazy Zebra Push Down Doors" = Leptotene (Condense) · Zygotene (Synapsis pairing) · Pachytene (CROSSING OVER Recombinase!) · Diplotene (Chiasmata X-shape) · Diakinesis (Terminalisation)!',
    flashcards: [
      { q: 'Why does DNA Replication strictly occur in S-Phase WITHOUT doubling Chromosome count?', hint: 'DNA doubles (2C → 4C) while centromeres stay single (2n stays 2n)!', a: 'In S-phase, DNA content doubles 2C → 4C as sister chromatids form attached to ONE centromere → Chromosome count stays 2n!' },
      { q: 'Compare Competitive Inhibitor (Malonate vs Succinate) on Enzyme V_max & K_m:', hint: 'High substrate outcompetes inhibitor eventually!', a: 'Competitive Inhibition RAISES apparent K_m (needs more substrate) while V_max stays UNCHANGED! Non-competitive drops V_max!' },
      { q: 'G₀ Quiescent Stage neurons & heart cells sit alive yet:', hint: 'Metabolically active, paused proliferation.', a: 'Remain metabolically active cleanly without dividing unless emergency injury calls them back!' },
    ],
    mistakes: [
      { wrong: 'Stating DNA multiplies in G₁ or G₂ instead of S-Phase', fix: 'DNA replicates ONLY in S-Phase! Centriole also duplicates in Cytoplasm during S-Phase! Tubulin proteins build in G₂!' },
      { wrong: 'Mixing Peptide vs Glycosidic vs Phosphodiester bonds', fix: 'Proteins = Peptide (CO−NH); Starch/Cellulose = Glycosidic (O-bridge); DNA backbone = 3′–5′ Phosphodiester!' },
    ],
    practice: [
      { q: 'Most abundant protein in the ANIMAL world vs TOTAL Biosphere respectively:', opts: ['RubisCO & Insulin', 'Collagen (Animal) & RuBisCO (Total Biosphere!)', 'Keratin & RuBisCO'], a: 1 },
      { q: 'Best stage to count & photograph Chromosome Morphology cleanly under microscope:', opts: ['Prophase', 'Metaphase (Equatorial Plate!)', 'Telophase'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Carbohydrates, Zwitterions, Protein Structures & Cofactors',
        body: [
          'Cellulose is a HOMOPOLYMER of β-Glucose (unbranched; Iodine DOES NOT trap inside so turns ZERO blue color — Starch helix traps I₂ blue!). Chitin = N-acetylglucosamine (Fungal walls + Arthropod shells!).',
          'Proteins: Primary (Sequence), Secondary (α-helix / β-pleated H-bonds), Tertiary (3D active crevice — Myoglobin!), Quaternary (Multiple subunits — Haemoglobin 2α+2β!).',
          'Cofactors: Prosthetic Group (tightly covalent like Haem in Catalase!), Co-enzyme (organic vitamins NAD⁺/FAD transient!), Metal Ion (Zn²⁺ in Carboxypeptidase!). Removing cofactor leaves inactive Apoenzyme!',
        ],
        solved: {
          q: 'If a diploid onion root-tip cell holds 2n = 16 chromosomes and 2C DNA in G₁, state Chromosome count & DNA amount after S-phase and after Meiosis-I.',
          steps: [
            'After S-phase: Sister chromatids synthesise on same centromeres ⇒ Chromosomes STAY 16, DNA DOUBLES to 4C!',
            'After Meiosis-I (Reductional Anaphase-I splits homologous pairs): Chromosomes HALVE to 8, DNA halves from 4C → 2C!',
            'After Meiosis-II: Chromosomes stay 8, DNA halves cleanly to 1C per gamete!',
          ],
          a: 'G₁ (16, 2C) → Post-S (16, 4C) → Post-Meiosis-I (8, 2C) → Post-Meiosis-II (8, 1C)!',
        },
        formula: 'Secondary Metabolites: Morphine (Alkaloid) · Abrin/Ricin (Toxin) · Concanavalin-A (Lectin)',
      },
      {
        heading: '3. Mitosis Metaphase vs Anaphase + Secondary Metabolites',
        body: [
          'Anaphase-I splits HOMOLOGOUS Chromosomes (centromeres DO NOT split!). Anaphase of Mitosis & Anaphase-II strictly split CENTROMERES dividing Sister Chromatids!',
        ],
        formula: 'S-Phase = DNA & Centriole Copy   |   Cytokinesis: Plant (Cell Plate Centre→Out) vs Animal (Furrow)',
      },
    ],
  },

  'c11-bio-plantphys': {
    story:
      'Think of Photosynthesis Z-Scheme as a 2-Stage Solar Water Fountain: PS-II (680 nm) uses sunlight to crack water (releasing fresh O₂ we breathe!) lifting electrons uphill; they roll down making ATP money; PS-I (700 nm) kicks them uphill AGAIN making NADPH reducing battery power so Calvin Cycle inside Stroma can bake Sugar from CO₂!',
    mnemonic:
      'Hatch-Slack C₄ Trick: Zero Photorespiration Waste! First CO₂ Fix = PEPcase in Mesophyll (making 4C OAA) → Bundle Sheath Kranz Cells use RuBisCO rich in CO₂ (Maize, Sugarcane, Sorghum)! PGR Opposites: Ethylene = Fruit Ripener · ABA = Stress/Dormancy Hormone!',
    flashcards: [
      { q: 'How many ATP and NADPH molecules bake ONE Glucose (6 CO₂ fixed) in C₃ Calvin Cycle?', hint: '3 ATP & 2 NADPH per single CO₂!', a: '6 × 3 = 18 ATP and 6 × 2 = 12 NADPH! (In C₄ Maize add +12 extra ATP regeneration = 30 ATP total!).' },
      { q: 'Total Net ATP yielded when 1 Glucose breaks cleanly through Aerobic Glycolysis + Krebs + ETS?', hint: 'Count Glycolysis (7 or 2+NADH), Link + Krebs NADH/FADH₂!', a: '38 ATP (or 32–36 depending on Shuttle)! Glycolysis in Cytoplasm yields Net 2 ATP + 2 NADH WITHOUT O₂!' },
      { q: 'Which Plant Hormone performs "Bolting" in cabbages & delays leaf Senescence (Richmond-Lang)?', hint: 'Internode elongation vs Youth hormone!', a: 'Gibberellins trigger Bolting (internode shoot); Cytokinins delay aging & fuel apical dominance relief!' },
    ],
    mistakes: [
      { wrong: 'Putting Cyclic Photophosphorylation inside Stroma or yielding NADPH + O₂', fix: 'Cyclic (PS-I 700nm only, inside Stroma Lamellae!) builds ONLY ATP — zero O₂ and ZERO NADPH!' },
      { wrong: 'Forgetting Oxygen serves ONLY as FINAL Electron Acceptor at Complex-IV Cytochrome a₃', fix: 'In Respiration ETS, O₂ sits at the very end grabbing e⁻ + H⁺ to form metabolic Water — no O₂ stops entire Krebs + ETS backup!' },
    ],
    practice: [
      { q: 'First stable 3-Carbon product of C₃ Calvin Cycle vs 4-Carbon in C₄ Maize:', opts: ['3-PGA (C₃) & Oxaloacetic Acid OAA (C₄)', 'RuBP & PEP', 'Pyruvate & Malate'], a: 0 },
      { q: 'Respiratory Quotient (RQ = CO₂/O₂) for Carbohydrates vs Fats (Tripalmitin) & Organic Acids:', opts: ['Carbs = 1.0, Fats ≈ 0.7, Organic Acids > 1.0', 'All equal 1.0', 'Fats > 1.0'], a: 0 },
    ],
    extraPages: [
      {
        heading: '2. Glycolysis (10-Step) + Krebs Cycle & Amphibolic Pathway',
        body: [
          'Glycolysis (EMP Pathway — 10 Cytoplasm steps, universal across ALL organisms!): Glucose (6C) → 2 Pyruvate (3C) + Net 2 ATP + 2 NADH (Key Rate Enzyme: Phosphofructokinase!).',
          'Krebs Cycle (Mitochondrial Matrix): Acetyl-CoA (2C) + OAA (4C) → Citric Acid (6C). Per 1 Acetyl-CoA turn: 3 NADH + 1 FADH₂ + 1 GTP(ATP) + 2 CO₂↑!',
          'Why is Respiration called AMPHIBOLIC (not just Catabolic)? Because intermediates like Acetyl-CoA & α-Ketoglutarate also build Fats & Amino Acids up (Anabolism + Catabolism)!',
        ],
        solved: {
          q: 'Compare Kranz Anatomy C₄ Plants vs Temperate C₃ Plants across 3 Board Parameters.',
          steps: [
            '1) CO₂ Acceptor & Enzyme: C₃ uses 5C RuBP (RuBisCO); C₄ uses 3C PEP (PEPcase in Mesophyll — zero O₂ affinity!).',
            '2) Photorespiration Loss: Huge wasteful C₂ cycle in hot sunny C₃ leaves; ZERO in C₄ (PEPcase concentrates CO₂ inside thick-walled Bundle Sheath Kranz rings!).',
            '3) Examples & Optimum Temp: Wheat/Rice = C₃ (20–25°C); Maize/Sugarcane/Sorghum = C₄ (30–40°C high yield!).',
          ],
          a: 'C₄ (Maize/Sugarcane) eliminates Photorespiration waste using Kranz Mesophyll PEPcase + Bundle-Sheath RuBisCO!',
        },
        formula: 'ETS Complexes: I (NADH) · II (FADH₂) · III (Cyt bc₁) · IV (Cyt a-a₃) · V (F₀-F₁ ATP Synthase)',
      },
      {
        heading: '3. Photoperiodism, Vernalisation & PGR Master Table',
        body: [
          'Auxin (IAA/2,4-D): Kills broadleaf dicot weeds on farms + roots stem cuttings! Abscisic Acid ("Stress Hormone"): Closes Stomata fast during drought + enforces Seed Dormancy!',
        ],
        formula: 'Red light 660 nm + Far-Red 730 nm = Emerson Enhancement Effect (PS-I + PS-II work together!)',
      },
    ],
  },

  'c11-bio-humanphys': {
    story:
      'Think of Human Physiology like the cleanest automated city ever engineered: Alveoli swap gases effortlessly down Diffusion gradients; Cardiac Pacemaker SA Node sparks 72 beats/min (Lub = AV valves snap shut, Dub = Semilunar valves slam!); Kidneys filter 180 Litres blood fluid daily yet reabsorb 99% via Henle’s Counter-Current salty gradient leaving just 1.5 L urine!',
    mnemonic:
      'LUNG VOLUMES: Tidal Volume TV (500 mL) · IRV (2500–3000) · ERV (1000–1100) · Residual RV (1100–1200 — NEVER leaves lungs!)! Cardiac ECG Waves: P = Atrial Depol, QRS = Ventricular Depol, T = Ventricular Repol!',
    flashcards: [
      { q: 'Bohr Effect: Why does Haemoglobin happily DUMP Oxygen right at sprinting Muscle tissue?', hint: 'Tissues run warm, high CO₂ & low pH (acidic)!', a: 'High pCO₂, High H⁺ (Low pH) & Warm Temp shift O₂−Hb Dissociation curve RIGHT releasing O₂!' },
      { q: 'What do Angiotensin-II + Aldosterone (RAAS) do when Blood Pressure drops?', hint: 'Kidney JGA triggers vasoconstriction + salt water rescue!', a: 'Constrict arterioles + reabsorb Na⁺ & water along DCT raising GFR & BP back up cleanly! (ANF from Heart cancels RAAS!)' },
      { q: 'Which Muscle band NEVER shortens during Sarcomere Actin-Myosin Sliding Contraction?', hint: 'Compare A-band vs I-band & H-zone!', a: 'Dark A-Band (Myosin length) NEVER changes width! Only Light I-Band & H-Zone shrink pulling Z-lines closer!' },
    ],
    mistakes: [
      { wrong: 'Claiming Pulmonary Semilunar valves make the "LUB" first heart sound', fix: 'LUB (S₁) = Closure of Bicuspid/Tricuspid AV Valves at Systole start! DUB (S₂) = Closure of Aortic/Pulmonary Semilunar Valves!' },
      { wrong: 'Calling Resting Nerve Membrane Positive inside vs Outside', fix: 'Resting Polarised Neuron (-70 mV) stays NEGATIVE INSIDE (+ Outside via 3Na⁺ out / 2K⁺ in ATP pump)! Depolarisation flips +ve inside via rapid Na⁺ rush IN!' },
    ],
    practice: [
      { q: 'Total Cardiac Output (Heart beats 72/min × Stroke Volume 70 mL) in healthy resting adult:', opts: ['~5,040 mL/min (~5 Litres/min)', '2 Litres/min', '10 Litres/min'], a: 0 },
      { q: 'Most CO₂ travels from tissues back to Lungs inside Blood as:', opts: ['Dissolved gas (7%)', 'Bicarbonate ions HCO₃⁻ inside plasma (70%!)', 'Carbamino-Hb (20–25%)'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Respiratory Volumes Formulae, ECG + Sliding Filament Steps',
        body: [
          'Vital Capacity VC = ERV + TV + IRV (~4000–4600 mL — maximum air breathed out after deep inhale!). Total Lung Capacity TLC = VC + RV! Inspiratory Capacity IC = TV + IRV.',
          'Henle Counter-Current Trap: Descending limb = Permeable ONLY to WATER (concentrates filtrate downward); Ascending thick limb = Permeable ONLY to NaCl ELECTROLYTES (dilutes filtrate upward)!',
          'Synaptic Transmission: Action potential opens Voltage Ca²⁺ channels at Axon knob → Vesicles dump Acetylcholine across cleft → opens Post-synaptic Na⁺ gates!',
        ],
        solved: {
          q: 'Trace 3 clean hormonal checks on Kidney Regulation (ADH, RAAS, ANF) — Top 5-Mark Board Question!',
          steps: [
            '1) ADH (Vasopressin from Neurohypophysis): Dehydration triggers osmoreceptors → ADH makes DCT & Collecting Duct porous to Water → concentrated small urine preventing diuresis! (Lack causes Diabetes Insipidus!).',
            '2) RAAS (JGA Complex): Low GFR releases Renin → Angiotensinogen → Angiotensin I & II → shrinks arterioles & cues Adrenal Cortex to release Aldosterone reabsorbing Na⁺ + Water in DCT!',
            '3) ANF (Atrial Natriuretic Factor): High Blood Pressure stretches Heart Atria → releases ANF vasodilating vessels to drop BP cleanly (natural brake on RAAS!).',
          ],
          a: 'ADH saves Water in Collecting Duct; JGA-RAAS boosts Na⁺/BP; Heart ANF dilates & lowers excess BP!',
        },
        formula: 'Resting Nerve = −70 mV (3Na⁺ Out / 2K⁺ In)   |   Sarcomere Unit = Z-Line to Z-Line',
      },
      {
        heading: '3. Endocrine Hormones Quick Cheat + Skeleton Joints',
        body: [
          'Anterior Pituitary: GH, PRL, TSH, ACTH, LH, FSH. Posterior Pituitary STORES only 2 hypothalamic hormones: Oxytocin (birth + milk ejection!) & ADH!',
          'Calcium Duo: Parathyroid PTH RAISES blood Ca²⁺ (Bone resorption!); Thyroid Calcitonin (TCT) LOWERS blood Ca²⁺! Insulin lowers glucose; Glucagon raises glucose!',
          'Joints: Ball & Socket (Shoulder/Hip), Hinge (Knee/Elbow), Pivot (Atlas-Axis "No" neck!), Saddle (Thumb!).',
        ],
        formula: 'Adrenal Medulla = Fight/Flight (Adrenaline) · Pancreas Islets: α-Glucagon / β-Insulin',
      },
    ],
  },
}
