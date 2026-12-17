/* ─── CLASS 12 COMPLETE BOARD + JEE/NEET/NDA STORIES, EXTRA PAGES & FLASHCARDS ─── */

export const ENRICH_C12 = {
  'c12-phy-electrostatics': {
    story:
      'Think of Gauss’s Law like counting invisible spray hoses hidden inside a sealed room: it DOES NOT matter whether the room is a tiny sphere, giant cube, or lopsided potato — TOTAL outgoing Flux depends ONLY on how many charges live INSIDE (q_in / ε₀)! Any charge sitting OUTSIDE simply blows rays IN one wall and straight OUT the opposite wall = ZERO net flux! And inside a hollow metal car during lightning (Faraday Cage!), charges flee strictly to the outer skin leaving E = 0 safely inside!',
    mnemonic:
      'CAPACITOR DIELECTRIC TRAP: Battery CONNECTED = Voltage V stays Glued (C↑, Q↑, U↑)! Battery DISCONNECTED = Charge Q stays Trapped (V↓, E↓, U↓)! Notice u_E = ½ε₀E² lives EVERYWHERE in the gap!',
    flashcards: [
      { q: 'Electric Potential & Electric Field right at the equatorial bisector midpoint of an Electric Dipole:', hint: 'Equal +q and −q sit symmetric distances away!', a: 'Equatorial Potential V = ZERO everywhere! Yet Electric Field E = −kp/r³ ≠ 0 (points anti-parallel to dipole moment p⃗)!' },
      { q: 'Charge +Q sits at center of a cube of side a. Flux through ONE single square face vs entire cube:', hint: 'Cube has 6 symmetric square faces!', a: 'Total cube Flux = Q/ε₀; One face = Q / (6ε₀)! (Notice flux doesn’t depend on side length a!).' },
      { q: 'Two metallic spheres of radii R and 2R hold equal charges +Q, then touch via copper wire. Direction charge flows?', hint: 'Charge flows from HIGH Potential V=kQ/r → LOW Potential!', a: 'Smaller sphere R sits at HIGHER potential (2× V) ⇒ charge flows from SMALLER sphere → BIGGER sphere until potentials equalise!' },
    ],
    mistakes: [
      { wrong: 'Claiming E = 0 always guarantees Potential V = 0 too', fix: 'INSIDE a charged hollow conducting shell, E = 0, EXCEPT Potential stays HIGH & CONSTANT V = kQ/R equal to surface!' },
      { wrong: 'Treating Battery-Connected vs Isolated Dielectric slab capacitance identically for Energy', fix: 'Connected Battery pumps MORE charge in ⇒ U becomes K·U₀ (Rises!). Disconnected keeps Q fixed ⇒ U drops to U₀/K!' },
    ],
    practice: [
      { q: '64 identical water droplets each charged to Potential 5V coalesce into ONE big drop. New surface potential:', opts: ['20 V', '80 V (N^(2/3) × V = 16 × 5!)', '320 V'], a: 1 },
      { q: 'Equipotential surfaces due to an isolated point charge +q are:', opts: ['Parallel flat planes', 'Concentric spheres crowding closer near +q!', 'Cylinders'], a: 1 },
    ],
    extraPages: [
      {
        heading: '3. Parallel Plate Shielding, Mixed Dielectrics & Coalescing Drops Formula',
        body: [
          'Two Parallel Opposite-Charged Sheets (+σ, −σ): Outside BOTH sheets E = 0 cleanly; strictly BETWEEN sheets E = σ/ε₀ uniformly!',
          'Split Slab Shortcut: Side-by-side slabs filling Half-Area each behave as PARALLEL Capacitors (C = C₁ + C₂ = ½[K₁+K₂]C₀); Stacked slabs Half-Thickness each act as SERIES (1/C = 1/C₁ + 1/C₂ ⇒ Harmonic Mean)!',
          'N tiny identical charged drops coalescing into 1 big drop: R = N^(1/3)r · Q = Nq · C_big = N^(1/3)C · V_big = N^(2/3)V · U_big = N^(5/3)U!',
        ],
        formula: 'Between ±σ Plates: E = σ/ε₀   |   Big Drop: V_big = N^(2/3) V_small   |   U_common Loss = ½ C_eq (V₁−V₂)²',
      },
    ],
  },

  'c12-phy-electricity': {
    labId: 'circuit',
    story:
      'Think of Drift Velocity v_d inside Copper like shoppers inching through a packed festive bazaar: electrons themselves bounce wildly at 10⁵ m/s thermal speed hitting lattice atoms every picosecond (Relaxation time τ), yet the battery Electric Field gently nudges the whole crowd downstream at mere ~0.1 mm/s! Still, pushing the switch lights your ceiling fan IMMEDIATELY because the Electric Field impulse races along the wire at near light speed!',
    mnemonic:
      'Cell Equation Sign Guard: DISCHARGING V = E − I r (Terminal V < EMF E!) · CHARGING V = E + I r (Terminal V > EMF E!)! Internal Resistance r via Potentiometer Concept: r = R(l₁/l₂ − 1)!',
    flashcards: [
      { q: 'Two metals Manganin/Constantan make Meter Bridge / Standard resistors ONLY because:', hint: 'How do temperature α and resistivity ρ behave?', a: 'Tiny near-zero temperature coefficient α (resistance barely shifts when heated!) + moderately high ρ!' },
      { q: 'Zero current flows in a Wheatstone Bridge galvanometer ONLY when:', hint: 'Opposite arm products or adjacent ratio!', a: 'P/Q = R/S! Crucially, swapping Battery & Galvanometer branches keeps Null Balance untouched!' },
      { q: 'Why does EMF E differ from Terminal Voltage V on open vs closed switch?', hint: 'I = 0 when switch stays open!', a: 'Open Circuit (I = 0) ⇒ V = E! Closed Circuit supplying current I ⇒ internal drop Ir reduces terminal V = E − Ir!' },
    ],
    mistakes: [
      { wrong: 'Confusing Kirchhoff Voltage Loop (KVL) signs crossing Resistors & Cells', fix: 'Walk Loop clockwise: Stepping WITH Current I through resistor = −IR; AGAINST Current = +IR! Jumping − → + inside Cell = +E; + → − = −E!' },
      { wrong: 'Claiming Mobility μ rises when Cu wire warms up', fix: 'Mobility μ = eτ/m drops in hot Metals (more atomic lattice collisions shrink τ), lowering conductivity σ!' },
    ],
    practice: [
      { q: 'V−I graph plotted for two temperatures T₁ & T₂ shows smaller current slope at T₁ for a metallic conductor. Therefore:', opts: ['T₁ > T₂ (Higher T = Higher R = Flatter I vs V slope!)', 'T₁ < T₂', 'T₁ = T₂'], a: 0 },
      { q: 'Condition for MAX Power delivered by cell (E, r) into external load R:', opts: ['R ≫ r', 'R = r (gives 50% efficiency, Max Power E²/4r!)', 'R = 0'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Kirchhoff Two-Loop Strategy & Series-Parallel Identical Cell Grouping',
        body: [
          'KCL (∑I = 0) rests strictly on Conservation of ELECTRIC CHARGE! KVL (∑ΔV = 0) rests strictly on Conservation of ENERGY!',
          'Identical Cells (n in series): E_eq = nE, r_eq = nr. Parallel (m identical): E_eq = E (SAME!), r_eq = r/m! Notice connecting 1 cell BACKWARD among n series cells subtracts TWICE: E_eq = (n − 2)E while r_eq stays nr!',
          'Mixed Grouping (n per row × m rows = N total cells) pushes MAXIMUM current through external load R cleanly when nr = mR (Internal = External)!',
        ],
        solved: {
          q: '5-MARK BOARD CLASSIC: Find current I in each branch of unbalanced bridge / two-cell loop: Cell₁ (2V, 1Ω) & Cell₂ (4V, 2Ω) connect in parallel aiding each other across R = 4 Ω.',
          steps: [
            'Shortcut via Parallel Equivalence: E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂) = (2×2 + 4×1)/(1 + 2) = 8/3 V!',
            'Equivalent internal resistance r_eq = r₁r₂/(r₁ + r₂) = (1×2)/(1 + 2) = 2/3 Ω!',
            'Current through external load R = 4 Ω: I = E_eq / (R + r_eq) = (8/3) / (4 + 2/3) = (8/3) / (14/3) = 4/7 ≈ 0.57 A!',
          ],
          a: 'Parallel Cells: E_eq = 8/3 V, r_eq = 2/3 Ω ⇒ Load Current I = 8/14 = 4/7 A ≈ 0.57 A!',
        },
        formula: 'v_d = I / (n e A)   |   μ = v_d / E = eτ/m   |   J = σE   |   Reverse 1 of n cells ⇒ (n−2)E',
      },
      {
        heading: '3. Meter Bridge Shifts & Temperature α Numerical',
        body: [
          'If thick copper connecting strips or End Errors aren’t negligible, keep known S comparable to X so Balance Length l lands comfortably near central 40–60 cm reducing % error!',
          'Resistivity Variation: R_t = R₀[1 + α(T − T₀)]! Notice Metals (+ve α), Alloys (tiny +ve α), Semiconductors & Insulators (−ve α)!',
        ],
        formula: 'Wheatstone Null: X/S = l/(100−l)   |   α = (R₂ − R₁) / [R₁(T₂ − T₁)]',
      },
    ],
  },

  'c12-phy-magnetism-ac': {
    labId: 'circuit',
    story:
      'Think of Electromagnetic Induction (Faraday & Lenz) like a Stubborn Inertia Police Officer: push a North magnet pole IN towards a copper coil → coil IMMEDIATELY conjures a North face right back to push you away! Yank that magnet OUT → coil flips into South face begging you to stay! Always opposing CHANGE in magnetic flux — that’s how Lenz obeys Conservation of Energy!',
    mnemonic:
      'C-I-V-I-L AC Phase Shortcut: In Capacitor C → Current I leads Voltage V! In Inductor L → Voltage V leads Current I! And EM Waves Spectrum descending Wavelength: "Rich Men In Vegas Use X-ray Gadgets" (Radio → Micro → IR → Visible → UV → X → Gamma)!',
    flashcards: [
      { q: 'Step-Down Transformer steps 2200V down cleanly to 220V. Turns ratio N_p : N_s & Current I_p : I_s (ideal):', hint: 'Power V_p I_p = V_s I_s stays constant!', a: 'Turns N_p : N_s = 10 : 1, while Current reverses I_p : I_s = 1 : 10 (Secondary thick wire carries 10× heavier current!).' },
      { q: 'Proton and α-particle (same Kinetic Energy K) enter ⊥ uniform B-field. Ratio of circular radii R_p : R_α?', hint: 'r = √(2mK) / qB! Notice m_α = 4m_p and q_α = 2q_p ⇒ √4 / 2 = 1!', a: '1 : 1 (EXACT EQUAL RADII!) Look carefully whether they share same Velocity, Momentum, or KE!' },
      { q: 'Diamagnetic vs Paramagnetic vs Ferromagnetic Susceptibility χ & Temp check:', hint: 'Water/Copper repel slightly (−ve χ); Iron domains surge!', a: 'Dia (small −ve χ, T-independent, Meissner expels B!); Para (+ve small χ ∝ 1/T Curie); Ferro (HUGE +ve χ ≫ 1, loses above Curie T_c)!' },
    ],
    mistakes: [
      { wrong: 'Using Galvanometer directly as Ammeter without checking parallel vs series shunt', fix: 'AMMETER converts with TINY SHUNT (S) in PARALLEL (lowers R near 0!); VOLTMETER converts with HUGE R in SERIES (raises R near ∞)!' },
      { wrong: 'Using Peak Voltage V₀ instead of V_rms in AC Power / Heater problems', fix: 'Home 220V mains IS V_rms (Peak V₀ = 220√2 = 311 V!)! Always compute P_avg = V_rms I_rms cosφ!' },
    ],
    practice: [
      { q: 'Sharpness (Quality Factor Q) of Series LCR Resonance improves when Circuit Resistance R is:', opts: ['Increased', 'Decreased cleanly (Q = 1/R √[L/C])', 'Infinite'], a: 1 },
      { q: 'Displacement Current I_d = ε₀(dΦ_E/dt) inside empty Capacitor Gap equals:', opts: ['Zero always', 'Conduction current I flowing along outer wire!', 'Half of I'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Biot-Savart Axis + Ampere Solenoid + Force Between Parallel Wires (1 Ampere Def.)',
        body: [
          'Two long parallel wires carrying I₁, I₂ distance d apart exert Force per unit length F/L = μ₀ I₁ I₂ / (2πd)! SAME direction currents ATTRACT; OPPOSITE direction currents REPEL! (Defines 1 Ampere cleanly when F/L = 2 × 10⁻⁷ N/m at d = 1 m!).',
          'Motional EMF of rod rotating at ω around one end inside B: ε = ½ B ω L²! Moving straight at v ⊥ B: ε = B L v!',
          'AC Generator: ε = NBAω sin(ωt). Maximum peak ε₀ = NBAω!',
        ],
        solved: {
          q: '5-MARK BOARD PROOF: Circular coil radius R carrying current I — write Axial B formula & find where axial field drops to 1/8 of Center field.',
          steps: [
            'Biot-Savart Axial Field: B_axis = μ₀IR² / [2(R² + x²)^(3/2)]. At Center (x = 0): B₀ = μ₀I / (2R).',
            'Ratio B_axis / B₀ = R³ / (R² + x²)^(3/2) = 1/8.',
            'Invert both sides: [1 + (x/R)²]^(3/2) = 8 ⇒ 1 + (x/R)² = 8^(2/3) = 4 ⇒ x² = 3R² ⇒ x = √3 R!',
          ],
          a: 'B(x)/B₀ = [1 + (x/R)²]^(−3/2) = 1/8 ⇒ x = √3 R!',
        },
        formula: 'I_rms = I₀/√2   |   tanφ = (X_L − X_C)/R   |   E/B = c (EM Wave Transverse E ⊥ B ⊥ ĉ)',
      },
      {
        heading: '3. Transformer 4 Core Losses + Choke Coil & EM Spectrum Uses',
        body: [
          'Four Transformer Losses (Guaranteed 3M): (1) Copper I²R → Thick copper coils; (2) Eddy Currents → Laminated insulated Soft Iron plates; (3) Hysteresis loop → Narrow-area Soft Iron core; (4) Flux Leakage → Wind primary & secondary concentrically over same limb!',
          'EM Uses Quick Match: Microwaves (Radar/Oven), Infrared (Thermal/Remote), UV (LASIK/Water Purifiers), X-rays (Fractures/Crystals), Gamma (Cancer radiotherapy)!',
        ],
        formula: 'X_L = ωL (Passes DC, blocks High-f AC) · X_C = 1/ωC (Blocks DC, passes AC)',
      },
    ],
  },

  'c12-phy-optics-modern': {
    labId: 'optics',
    story:
      'Think of Dual Nature like an Atom Vending Machine: an Electron sits trapped in a metal hole needing exact entry price Φ₀ (Work Function!). Shine dim red light for 10 YEARS → zero electrons jump if each red photon hν < Φ₀! Switch to dim BLUE light (hν > Φ₀) → POP, instantaneous ejection in < 10⁻⁹ seconds!',
    mnemonic:
      'PHOTOELECTRIC KNOBS: Intensity = Number of Photons ⇒ Changes PHOTOCURRENT linearly (V₀ unchanged)! Frequency = Energy per Photon ⇒ Changes K_max & Stopping Potential V₀ linearly (Slope of V₀ vs ν ALWAYS = h/e Universally!)!',
    flashcards: [
      { q: 'Convex lens (glass n=1.5) sits dipped completely inside Carbon Disulphide (n=1.65). Does it converge or diverge?', hint: 'Medium n_m > Lens n_g flips (n_g/n_m − 1) NEGATIVE!', a: 'CONVERGING LENS FLIPS DIVERGING! Focal length becomes Negative because light speeds up inside glass compared to CS₂!' },
      { q: 'Equilateral glass lens (f = 20 cm) is sliced vertically cleanly down middle into 2 plano-convex halves. Focal length of EACH half:', hint: 'Only 1 curved surface now: 1/R₁ − 0 cuts power in half!', a: 'Focal Length DOUBLES to 40 cm! (Wait: slicing HORIZONTALLY keeps f = 20 cm unchanged, just dimmer intensity!).' },
      { q: 'Half-Wave vs Full-Wave Silicon p-n Diode Rectifier ripple frequency (50 Hz mains):', hint: 'Count pulses per second!', a: 'Half-Wave = 50 Hz; Full-Wave = 100 Hz! Note: Diode conducts ZERO reverse current until Zener/Avalanche breakdown!' },
    ],
    mistakes: [
      { wrong: 'Writing YDSE Intensity Max = I₁ + I₂', fix: 'WAVE AMPLITUDES add before squaring: I_max = (√I₁ + √I₂)² and I_min = (√I₁ − √I₂)²! Equal slits give I_max = 4I₀ and I_min = 0!' },
      { wrong: 'Claiming Nuclear Force is purely Attractive or proportional to Charge', fix: 'Nuclear Force is Charge-INDEPENDENT (n−n ≈ p−p ≈ n−p), shortest range (~2 fm), saturating, and becomes strongly REPULSIVE below 0.8 fm preventing nuclear collapse!' },
    ],
    practice: [
      { q: 'Electron and Proton share IDENTICAL de Broglie Wavelength λ = h/p. Which has larger Kinetic Energy?', opts: ['Proton', 'Electron (K = h²/[2mλ²] ⇒ lighter mass m wins!)', 'Equal KE'], a: 1 },
      { q: 'When Arsenic (Pentavalent) dopes pure Silicon wafer cleanly:', opts: ['Wafer becomes net positively charged', 'Becomes n-type semiconductor YET remains Electrically NEUTRAL overall!', 'Becomes p-type'], a: 1 },
    ],
    extraPages: [
      {
        heading: '3. Einstein Photoelectric, Bohr Energy + Nuclear Binding Curve & p-n Forward/Reverse Graphs',
        body: [
          'Nuclear Binding Energy Curve: Peak stability around Iron Fe⁵⁶ (~8.8 MeV/nucleon)! Light nuclei (²H, ³H) FUSE releasing massive energy; Heavy nuclei (²³⁵U) FISSION releasing ~200 MeV per atom!',
          'Deuteron vs Alpha Binding Trap: Higher BE per nucleon = HIGHER stability (NOT higher total BE!).',
          'p-n Junction Biasing: Forward (+ to p, − to n) overcomes Barrier Potential V_B (~0.7V Si, 0.3V Ge), shrinks Depletion Layer, surges mA current! Reverse widens Depletion Layer, carries tiny μA drift of minority carriers!',
        ],
        formula: 'BE = Δm × 931.5 MeV   |   V_B(Si) ≈ 0.7 V, Ge ≈ 0.3 V   |   I_max/I_min = (r+1)²/(r−1)² (r=a₁/a₂)',
      },
    ],
  },

  'c12-chem-solnelec': {
    story:
      'Think of Raoult’s Law as Molecular Peer Pressure! Ideal Solution (Benzene + Toluene) loves neighbors equally as self (ΔH_mix = 0). Positive Deviation (Ethanol + Acetone) hates strangers, breaks H-bonds & escapes FASTER as vapour → boils EARLY at Minimum Boiling Azeotrope! Negative Deviation (CHCl₃ + Acetone) forms brand-new H-bonds hugging tight → vapour drops → boils HIGH at Maximum Boiling Azeotrope!',
    mnemonic:
      'SALT BRIDGE KEEPS PEACE: Inverted U-tube (KCl/KNO₃ Agar) completes circuit WITHOUT mixing solutions while balancing charges! Conductance Dilution Rule: Dilution ↑ ⇒ Conductivity κ ALWAYS ↓ (fewer ions per cm³!), yet Molar Conductivity Λ_m ALWAYS ↑ (more total ion space)!',
    flashcards: [
      { q: 'Which gas leaves water FIRST upon heating Soda/Aquarium: high K_H or low K_H?', hint: 'Henry Law: p = K_H x ⇒ Higher K_H = Lower Solubility!', a: 'Higher Henry’s Constant K_H means LOWER solubility — so Helium / N₂ escape even easier than CO₂! Aquatic fish thrive in COLD water (lower K_H)!' },
      { q: 'Calculate van ’t Hoff factor i for 100% ionised K₄[Fe(CN)₆] and Dimerised Benzoic Acid in Benzene:', hint: 'Count total independent particles!', a: 'K₄[Fe(CN)₆] → 4 K⁺ + [Fe(CN)₆]⁴⁻ = 5 ions (i = 5)! Dimerised Benzoic Acid (2 → 1) drops i = ½ = 0.5!' },
      { q: 'Products of Electrolysis using Platinum electrodes on Aqueous NaCl vs Aqueous CuSO₄:', hint: 'Watch Overpotential O₂/Cl₂ & Cathode E°!', a: 'Aq. NaCl → H₂(Cathode) + Cl₂(Anode) + NaOH left! Aq. CuSO₄ (Pt) → Cu metal(Cathode) + O₂(Anode) + Acidic H₂SO₄ left!' },
    ],
    mistakes: [
      { wrong: 'Using Molar Mass M directly without van ’t Hoff factor i on NaCl / KCl / BaCl₂', fix: 'Electrolytes split! M_observed = M_normal / i (so Osmotic π or ΔT_f measures ½ or ⅓ normal molar mass unless i multiplies cleanly!)' },
      { wrong: 'Forgetting Lead Storage Battery recharges cleanly IN REVERSE!', fix: 'Discharging consumes H₂SO₄ density turning both plates PbSO₄; Recharging flips reaction back restoring Pb (Anode), PbO₂ (Cathode) & conc. H₂SO₄!' },
    ],
    practice: [
      { q: 'Which 0.1 M aqueous solution shows the HIGHEST Boiling Point?', opts: ['0.1 M Urea (i=1)', '0.1 M NaCl (i=2)', '0.1 M Al₂(SO₄)₃ (i=5 ions ⇒ Max ΔT_b!)'], a: 2 },
      { q: 'How many Faradays electricity reduce 1 mole of MnO₄⁻ cleanly into Mn²⁺ in acidic medium?', opts: ['2 F', '5 F (Oxidation drops +7 → +2!)', '7 F'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Kohlrausch Limiting Λ°_m, Faraday Laws & Primary/Secondary Batteries',
        body: [
          'Kohlrausch Magic (Weak Electrolytes Λ°_m): Extrapolation fails for weak CH₃COOH! Compute algebraically from Strong Salts: Λ°_m(CH₃COOH) = Λ°_m(CH₃COONa) + Λ°_m(HCl) − Λ°_m(NaCl)! Degree of dissociation α = Λ_m / Λ°_m!',
          'Battery Types: Dry Cell (Leclanche Zn/MnO₂-NH₄Cl, ~1.5V declines steadily) | Mercury Cell (Zn-Hg / KOH-HgO, CONSTANT 1.35V for watches because zero net ion change!) | Lead Storage (12V car battery!) | H₂−O₂ Fuel Cell (Apollo spacecraft drank condensed clean water byproduct!).',
          'Corrosion Prevention = Rusting Fe₂O₃·xH₂O! Sacrificial Zinc plating (Galvanisation) saves Iron even when scratched!',
        ],
        solved: {
          q: '5-MARK ELECTROCHEMISTRY CLASSIC: Calculate Λ°_m for NH₄OH given Λ°_m(Ba(OH)₂) = 457.6, Λ°_m(BaCl₂) = 240.6, Λ°_m(NH₄Cl) = 129.8 S cm² mol⁻¹.',
          steps: [
            'Notice Ba(OH)₂ carries TWO OH⁻ ions and BaCl₂ carries TWO Cl⁻ ions — divide both by 2 cleanly!',
            '½ Λ°_m(Ba(OH)₂) + Λ°_m(NH₄Cl) − ½ Λ°_m(BaCl₂) = Λ°_m(NH₄⁺) + Λ°_m(OH⁻)!',
            '= ½(457.6) + 129.8 − ½(240.6) = 228.8 + 129.8 − 120.3 = 238.3 S cm² mol⁻¹!',
          ],
          a: 'Watch stoichiometry (½ Ba²⁺): 228.8 + 129.8 − 120.3 = 238.3 S cm² mol⁻¹!',
        },
        formula: 'K_a = cα²/(1−α)   |   π = (n/V)RT = iCRT   |   Corrosion Anode: Fe → Fe²⁺ + 2e⁻',
      },
      {
        heading: '3. Reverse Osmosis, Molarity-Molality Density & Electrolysis Rules',
        body: [
          'Applying external Pressure P > Osmotic Pressure π on Salty Sea Water side pushes PURE H₂O backwards through Cellulose Acetate membrane → Desalination Reverse Osmosis (RO)!',
          'Isotonic IV Drip Rule: Blood plasma matches 0.9% (w/v) NaCl — hypotonic swells/bursts RBCs; hypertonic shrivels (plasmolysis)!',
        ],
        formula: 'Unit Cell Molarity-free Coll: R.L.V.P. = (p°−p)/p° = χ_B   |   1 F = 96,500 C/mol',
      },
    ],
  },

  'c12-chem-kincoord': {
    story:
      'Think of Crystal Field Theory (CFT) like seating guests around a 3-D dining room: Ligands march straight down X, Y, Z axes to hug the Metal ion! Poor d_x²−y² & d_z² orbitals point straight INTO incoming Ligands getting pushed UP into high-energy e_g! Shy t₂g orbitals (d_xy, d_yz, d_xz) hide comfortably BETWEEN axes dropping down cleanly by Δ₀!',
    mnemonic:
      'KINETICS HALF-LIFE MAGIC: Zero-order t½ ∝ [R]₀ (Shrinks as reactant drains!) · 1st-Order t½ = INDEPENDENT of [R]₀ (0.693/k forever!) · Pseudo-First-Order = Excess Solvent Water (Ester Hydrolysis & Cane Sugar Inversion)!',
    flashcards: [
      { q: 'If Reactant concentration doubles & reaction rate jumps 4× (or 8×), order is:', hint: 'Rate ∝ [R]ⁿ!', a: '2ⁿ = 4 ⇒ Order 2! (2ⁿ = 8 ⇒ Order 3; Zero order keeps Rate CONSTANT even on doubling [R]!).' },
      { q: 'Why are Transition metals (Fe, V₂O₅, Ni, Pt) superstar Catalysts and make Coloured ions?', hint: 'Compare Variable Oxidation states + d−d transitions!', a: 'Variable oxidation states + vacant d-orbitals form unstable intermediates; partially filled d-electrons jump Δ₀ absorbing visible light (Sc³⁺ d⁰ & Zn²⁺ d¹⁰ stay COLOURLESS!).' },
      { q: 'Why does Cu²⁺ (E° = +0.34 V) refuse to release H₂ from dilute Acids, & why is Cr²⁺ a strong Reducer while Mn³⁺ is a strong Oxidiser?', hint: 'Cr³⁺ settles into half-filled t₂g³ stability; Mn²⁺ settles into d⁵!', a: 'Cu sits BELOW Hydrogen (+0.34V). Cr²⁺(d⁴) eagerly oxidises to ultra-stable t₂g³ Cr³⁺; Mn³⁺(d⁴) eagerly grabs 1 e⁻ becoming half-filled d⁵ Mn²⁺!' },
    ],
    mistakes: [
      { wrong: 'Confusing Molecularity with Order of Reaction', fix: 'Order is EXPERIMENTAL (can be 0, negative, fractional, whole number)! Molecularity is THEORETICAL (strictly whole integers 1, 2, 3 ONLY in elementary steps — never 0 or fractional!)' },
      { wrong: 'Balancing Permanganate MnO₄⁻ ionic equation wrong in Neutral vs Acidic', fix: 'Acidic MnO₄⁻ drops +7 → +2 (5 e⁻ change, oxidises Fe²⁺, I⁻→I₂, C₂O₄²⁻→CO₂)! Faintly Alkaline/Neutral MnO₄⁻ drops +7 → +4 MnO₂ (3 e⁻ change, oxidises I⁻ → IO₃⁻ Iodate!)!' },
    ],
    practice: [
      { q: 'Complex [Co(NH₃)₅(SO₄)]Br & [Co(NH₃)₅Br]SO₄ represent which Isomerism (give white BaCl₂ vs yellow AgBr)?', opts: ['Linkage', 'Ionisation Isomerism!', 'Geometrical cis-trans'], a: 1 },
      { q: 'Tetrahedral Splitting Δ_t vs Octahedral Δ₀ relation & Spin state:', opts: ['Δ_t = (4/9) Δ₀ (Always High Spin! Rarely pairs e⁻!)', 'Δ_t = 2 Δ₀', 'Δ_t = (9/4) Δ₀'], a: 0 },
    ],
    extraPages: [
      {
        heading: '2. Arrhenius, Collision Theory + Chromate/Permanganate Preparation',
        body: [
          'Collision Formula: Rate = P Z_AB e^(−Eₐ/RT)! Catalysts NEVER change ΔG, ΔH, or Equilibrium Constant K — they ONLY lower Activation Energy barrier Eₐ speeding BOTH forward & reverse equally!',
          'Potassium Dichromate Prep: Chromite ore FeCr₂O₄ + Na₂CO₃ + O₂ → Yellow Na₂CrO₄ —H⁺→ Orange Na₂Cr₂O₇ —KCl→ Orange K₂Cr₂O₇ crystals! Switch pH cleanly: CrO₄²⁻(Yellow Base) ⇌ Cr₂O₇²⁻(Orange Acid)!',
          'Mischmetall Alloy (Lanthanoids ~95% + Iron ~5%): builds lighter flints & tracer bullets! Actinoids show WIDER oxidation states (+3 to +7) because 5f, 6d, 7s energies lie ultra-close!',
        ],
        solved: {
          q: 'Write complete IUPAC names, Hybridisation, Geometry & Spin-Only Magnetic Moment of [Fe(CN)₆]³⁻ and [FeF₆]³⁻.',
          steps: [
            'Fe³⁺ is 3d⁵ (5 electrons).',
            'In [Fe(CN)₆]³⁻: CN⁻ is Strong Field ligand ⇒ pairs e⁻ into t₂g⁵ e_g⁰ (1 unpaired e⁻!) using inner d²sp³ Octahedral! μ = √(1×3) = 1.73 BM. Name: Hexacyanidoferrate(III) ion!',
            'In [FeF₆]³⁻: F⁻ is Weak Field ligand ⇒ stays t₂g³ e_g² (5 unpaired e⁻!) using outer sp³d² Octahedral! μ = √(5×7) = √35 = 5.92 BM. Name: Hexafluoridoferrate(III) ion!',
          ],
          a: '[Fe(CN)₆]³⁻ = d²sp³ Low Spin (1 unpaired, 1.73 BM); [FeF₆]³⁻ = sp³d² High Spin (5 unpaired, 5.92 BM)!',
        },
        formula: 'Units of k (Order n): (mol L⁻¹)^(1−n) s⁻¹   |   t_(99%) ≈ 2 t_(90%)   |   Isomers: [M(AA)₂X₂] shows Optical (cis ONLY!)',
      },
      {
        heading: '3. Werner’s Valency, Geometrical/Optical Rules & Metal Carbonyls',
        body: [
          'Synergic Bonding in Metal Carbonyls [Ni(CO)₄], [Fe(CO)₅]: CO donates σ lone pair C → M, and filled metal d-orbitals back-donate into vacant π* CO antibonding orbitals strengthening M−C bond (weakening C≡O)!',
          'Isomerism Trap: Tetrahedral complexes NEVER show Geometrical cis-trans! Square Planar [Ma₂b₂] shows cis/trans (cis-[Pt(NH₃)₂Cl₂] = Cisplatin cancer drug!), NO optical!',
        ],
        formula: 'Optical Active Octahedral = cis-[M(en)₂Cl₂]⁺ & [M(en)₃]³⁺ (trans is optically INACTIVE symmetric plane!)',
      },
    ],
  },

  'c12-chem-org1': {
    labId: 'organic',
    story:
      'Organic Reactions run by THREE tiny habits: (1) Always spot δ⁺ Electrophile vs δ⁻ Nucleophile (electrons ALWAYS arrow from Rich → Poor!); (2) Watch functional switches stay same-Carbon vs climb +1C (KCN/Grignard); (3) Never ignore Arrow Conditions — aq. KOH makes Alcohol while alc. KOH strips HX to Alkene, and 443 K H₂SO₄ builds Ethene while 413 K glues two Ethanols into Diethyl Ether!',
    mnemonic:
      'Aldol vs Cannizzaro Gatekeeper: Count α-Hydrogen next to C=O! "Got α-H? ⇒ Dilute NaOH → ALDOL! Zero α-H (HCHO, PhCHO)? ⇒ 50% Conc. NaOH → CANNIZZARO Self-Redox!"',
    flashcards: [
      { q: 'How do Aspirin and Paracetamol relate to Phenol / Salicylic Acid?', hint: 'Acetylate Salicylic acid −OH with Ac₂O!', a: 'Kolbe converts Phenol → Salicylic Acid; acetylating with (CH₃CO)₂O/H⁺ turns it straight into Aspirin!' },
      { q: 'Why does Chloroform CHCl₃ sit in DARK brown filled bottles with 1% Ethanol?', hint: 'Light oxidises CHCl₃ into deadly Phosgene gas COCl₂!', a: 'Prevents toxic Phosgene (COCl₂) formation in light+air; 1% Ethanol converts stray Phosgene safely into harmless Diethyl Carbonate!' },
      { q: 'Distinguish Propanone vs Propanal OR Phenol vs Benzoic Acid in 1 test:', hint: 'Tollens/Fehling vs NaHCO₃ fizz!', a: 'Propanal gives Silver Mirror (Tollens); Propanone fails Tollens! Benzoic Acid fizzes NaHCO₃; Phenol doesn’t!' },
    ],
    mistakes: [
      { wrong: 'Using H₂CrO₄ or KMnO₄ when trying to stop 1° Alcohol at Aldehyde', fix: 'Aqueous KMnO₄ blows right past Aldehyde straight to Acid! Use anhydrous PCC or Cu/573 K to freeze at Aldehyde!' },
      { wrong: 'Cleaving Anisole Ph−O−CH₃ into Bromobenzene + CH₃OH with HI', fix: 'Resonance strengthens sp² C(ring)−O bond ⇒ HI ALWAYS attacks the weaker O−CH₃ bond producing PHENOL + CH₃I!' },
    ],
    practice: [
      { q: 'Which reagent gives clean Substitution R−Cl WITHOUT toxic side liquid mixtures (only gaseous SO₂↑ + HCl↑ escape)?', opts: ['PCl₃', 'SOCl₂ / Pyridine (Darzen Thionyl Chloride!)', 'Cl₂/hν'], a: 1 },
      { q: 'Compound giving POSITIVE BOTH 2,4-DNP AND Yellow Iodoform (CHI₃) YET Negative Tollens:', opts: ['Pentan-3-one', 'Butan-2-one (has CH₃CO− group!)', 'Ethanal (positive Tollens!)'], a: 1 },
    ],
    extraPages: [],
  },

  'c12-chem-org2': {
    labId: 'organic',
    story:
      'Think of Benzene Diazonium Chloride (Ar−N₂⁺Cl⁻ at 0–5°C) as the "Passport Desk" of Aromatic Chemistry! Aniline checks in wearing an Ice Jacket (NaNO₂ + HCl, 273–278 K); once stamped Ar−N₂⁺Cl⁻, the N₂⁺ group is literally dying to escape as Nitrogen Gas bubbles — so ANY nucleophile (Cl⁻, Br⁻, I⁻, CN⁻, OH⁻, F⁻, H⁻) walks right onto the Benzene ring smoothly!',
    mnemonic:
      'BASICITY GOLDEN DIGITS: Methyl Water = "213" (2° > 1° > 3° > NH₃ > Aniline); Ethyl Water = "231" (2° > 3° > 1° > NH₃)! Protecting Aniline before Nitration/Bromination = Acetylate with Ac₂O first (-NHCOCH₃ calms ring!), then hydrolyse back!',
    flashcards: [
      { q: 'Why does Gabriel Phthalimide NEVER synthesise Aniline (C₆H₅NH₂)?', hint: 'Can aryl halide Ph−Cl undergo SN2 backside kick?', a: 'Aryl halides resist nucleophilic SN2 attack by Potassium Phthalimide due to partial double-bond C−X resonance!' },
      { q: 'Why are Essential Amino Acids named "Essential" & what links α-Helix Protein?', hint: 'Body cannot build them vs H-bonding!', a: '10 Essential Amino acids MUST come from diet (body cannot synthesise)! Intramolecular H-bonding coils polypeptide into α-Helix!' },
      { q: 'Name fat-soluble vs water-soluble Vitamins & Vitamin deficiencies:', hint: 'ADEK stay stored in fat/liver; B-complex & C wash out in urine!', a: 'A (Night blindness), B₁ (Beri-beri), C (Scurvy), D (Rickets), K (Delayed clotting)! Note: Vitamin B₁₂ stores in Liver & contains Cobalt!' },
    ],
    mistakes: [
      { wrong: 'Nitrating Aniline directly with conc. HNO₃ + H₂SO₄ expecting strictly p-Nitroaniline', fix: 'Trap! Aniline gets protonated into Anilinium (Ph−NH₃⁺, strong META director!) producing surprise **47% Meta-Nitroaniline**! Acetylate first for clean Para!' },
      { wrong: 'Calling Sucrose a Reducing Sugar because Glucose & Fructose inside are reducing', fix: 'Sucrose locks BOTH reducing aldehyde/ketone anomeric carbons inside its α-C1–β-C2 Glycosidic link → NON-REDUCING Sugar (negative Tollens/Fehling)!' },
    ],
    practice: [
      { q: 'Hinsberg Reagent (Benzenesulphonyl Chloride C₆H₅SO₂Cl) dissolves 1° Amine sulphonamide in KOH because:', opts: ['1° still has acidic N−H proton soluble in alkali; 2° lacks N−H (insoluble!), 3° zero rxn!', '3° forms gas', '2° dissolves faster'], a: 0 },
      { q: 'RNA replaces DNA Thymine base neatly with:', opts: ['Cytosine', 'Uracil (Paired with Adenine!)', 'Guanine'], a: 1 },
    ],
    extraPages: [],
  },

  'c12-chem-org-roadmap': {
    labId: 'organic',
    story:
      'NEVER memorise 150 disconnected Organic reactions separately! Every board conversion is just travelling between TWO Metro Hubs: Aliphatic Haloalkane/Cyanide (R−X / R−CN) and Aromatic Diazonium (Ar−N₂⁺Cl⁻). Always run Surinder Sir’s 2-Question GPS first: (1) Same carbon count, +1C, ×2C, or −1C? (2) Which Functional Gate swaps me there in shortest 2–3 hops?',
    mnemonic:
      'THREE MAGIC LADDERS: CLIMB +1C = R−X → alc. KCN → R−CN (splits to −COOH / −CHO / −CH₂NH₂)! JUMP ×2C = Wurtz (Na/dry ether)! DROP −1C = Hofmann Bromamide (RCONH₂ + Br₂/4NaOH) or Soda-Lime (RCOONa + NaOH/CaO, Δ)!',
    flashcards: [
      { q: 'Fast 3-step Conversion: Benzene → Aniline → Phenol → Aspirin:', hint: 'Nitrate → Reduce → Diazo/Warm → Kolbe + Ac₂O!', a: 'C₆H₆ —HNO₃/H₂SO₄→ PhNO₂ —Sn/HCl→ PhNH₂ —NaNO₂/HCl 0°C, warm H₂O→ PhOH —1.NaOH/CO₂ 2.Ac₂O→ Aspirin!' },
      { q: 'Step UP Methanol (1C CH₃OH) straight to Ethanol (2C C₂H₅OH) cleanly:', hint: 'OH → I/Cl → KCN → Amine → HNO₂!', a: 'CH₃OH —SOCl₂→ CH₃Cl —KCN→ CH₃CN —LiAlH₄→ CH₃CH₂NH₂ —HNO₂/H₂O→ CH₃CH₂OH!' },
      { q: 'Step DOWN Ethanamine (2C) back down to Methanamine (1C):', hint: 'Amine → Alcohol → Acid → Amide → Hofmann!', a: 'C₂H₅NH₂ —HNO₂→ C₂H₅OH —KMnO₄→ CH₃COOH —NH₃,Δ→ CH₃CONH₂ —Br₂/NaOH→ CH₃NH₂!' },
    ],
    mistakes: [
      { wrong: 'Using H₂O/KOH warm on Diazonium expecting Chlorobenzene instead of Phenol', fix: 'Sandmeyer (CuCl/HCl) puts Cl; just warming in plain Water swaps N₂⁺ straight to Phenol! H₃PO₂ erases N₂⁺ straight back to clean Benzene H!' },
      { wrong: 'Converting Ethyne directly into Toluene bypassing Benzene', fix: 'First trimerise 3 HC≡CH —Red hot Fe/873K→ Benzene, THEN Friedel-Crafts CH₃Cl/AlCl₃ puts −CH₃ giving Toluene!' },
    ],
    practice: [
      { q: 'Best 1-step reagent changing Amide R−CONH₂ straight down to 1° Amine (−1 Carbon):', opts: ['LiAlH₄ (keeps SAME C!)', 'Br₂ + 4 NaOH (Hofmann Bromamide!)', 'P₂O₅ (makes Nitrile!)'], a: 1 },
      { q: 'Alkyne Ethyne reacts with HgSO₄ + dil. H₂SO₄ at 333 K yielding:', opts: ['Ethanol', 'Ethanal (Acetaldehyde!)', 'Acetone'], a: 1 },
    ],
    extraPages: [],
  },

  'c12-math-relmat': {
    story:
      'Equivalence Relation (R, S, T) works like true Friendship on Set A: Reflexive = You are your own friend (aRa); Symmetric = If I follow you, you follow me (aRb ⇒ bRa); Transitive = Friend of my friend is my friend (aRb & bRc ⇒ aRc)! Matrices turn massive simultaneous equations x, y, z into one clean robotic inverse step X = A⁻¹ B!',
    mnemonic:
      'SYMMETRIC SPLIT: ANY Square Matrix A = ½(A + Aᵀ) [Symmetric] + ½(A − Aᵀ) [Skew-Symmetric]! Diagonal of EVERY Skew-Symmetric Matrix MUST BE ZERO! And Determinant scaling |kA| = kⁿ |A| (pull k out of ALL n rows!!)!',
    flashcards: [
      { q: 'For 3×3 matrix A with |A| = 5, evaluate |3A| and |adj(A)| quickly:', hint: '|kA| = kⁿ|A| and |adj A| = |A|^(n−1)!', a: '|3A| = 3³ × 5 = 135! |adj(A)| = 5^(3−1) = 25!' },
      { q: 'How many total Reflexive relations or total 2×2 matrices with entries {0, 1} exist?', hint: 'Count free independent choices!', a: '2×2 binary matrices = 2⁴ = 16! Reflexive relations on n elements = 2^(n² − n)!' },
      { q: 'Reversal Laws for Transpose and Inverse of product AB:', hint: 'Shoes & Socks rule — last in comes first out!', a: '(AB)ᵀ = Bᵀ Aᵀ AND (AB)⁻¹ = B⁻¹ A⁻¹ ALWAYS!' },
    ],
    mistakes: [
      { wrong: 'Treating Matrix Multiplication as Commutative AB = BA or Cancellation Law', fix: 'AB ≠ BA generally! If AB = 0, NEITHER A nor B has to be zero matrix! Verify Singular |A| = 0 FIRST before computing A⁻¹!' },
      { wrong: 'Mixing Symmetric (Aᵀ = A) with Skew-Symmetric (Aᵀ = −A) diagonals', fix: 'Even-order Skew-Symmetric determinant is always a perfect square, whereas EVERY ODD-ORDER (e.g. 3×3) Skew-Symmetric matrix has Determinant |A| = ZERO ALWAYS!' },
    ],
    practice: [
      { q: 'If f: R → R satisfies f(x) = x², f is:', opts: ['Bijective', 'Neither One-One nor Onto (f(−2)=f(2) & negative outputs missing!)', 'Onto only'], a: 1 },
      { q: 'If A is invertible 3×3 matrix with A · adj(A) = 10 I, then |A| equals:', opts: ['100', '10 (Since A·adjA = |A| I!)', '1000'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Onto Proof Template + 5-Mark Matrix Inversion System (AX = B)',
        body: [
          '1-1 & Onto Proof Checklist: (1) One-One: Assume f(x₁) = f(x₂) ⇒ prove cleanly x₁ = x₂! (2) Onto (Surjective): Set y = f(x), solve x in terms of y, verify x falls inside Domain, then plug back showing f(x) = y for ALL y ∈ Codomain!',
          'Matrix System Steps: Write AX = B → Compute |A| (If |A| ≠ 0, Unique Solution! Compute all 9 Cofactors A_ij cleanly with checkerboard + − + signs → adj(A) = Cᵀ → A⁻¹ = adj(A)/|A| → X = A⁻¹B!).',
        ],
        solved: {
          q: 'If Matrix A = [[2, −3], [−4, 7]], compute 2A⁻¹ cleanly and check Area of Triangle with vertices (1,0), (6,0), (4,3).',
          steps: [
            '|A| = 2(7) − (−3)(−4) = 14 − 12 = 2 ≠ 0.',
            '2×2 Adjoint Trick: Swap main diagonal (2 ↔ 7) & negate off-diagonal (−3 → 3, −4 → 4) ⇒ adj(A) = [[7, 3], [4, 2]]!',
            'Then 2A⁻¹ = 2 × (adj(A)/2) = adj(A) = [[7, 3], [4, 2]]! Triangle Area = ½ |det([[1,0,1],[6,0,1],[4,3,1]])| = ½ × 15 = 7.5 sq units!',
          ],
          a: '2×2 Swap-Negate gives 2A⁻¹ = [[7, 3], [4, 2]]; Determinant Area = 7.5 sq units!',
        },
        formula: 'A(adj A) = |A| I   |   A⁻¹ = adj(A)/|A|   |   (A⁻¹)ᵀ = (Aᵀ)⁻¹   |   |Aᵀ| = |A|',
      },
      {
        heading: '3. Consistency of AX = B When |A| = 0 & 2×2 Inverse Shortcut',
        body: [
          'When Determinant |A| = 0: Calculate vector (adj A)·B! If (adj A)·B ≠ 0 ⇒ INCONSISTENT (Zero Solutions); if (adj A)·B = 0 ⇒ May be Infinitely many or Consistent!',
        ],
        formula: 'Eq Relations on {1,2,3}: Total 5! (Bell number B₃)   |   Collinear Points ⇒ Δ Area = 0',
      },
    ],
  },

  'c12-math-diff': {
    story:
      'Think of Continuity vs Differentiability like a Roller Coaster Track! Continuous = NO broken missing gaps where track teleports (LHL = RHL = f(a))! Differentiable = NO sharp jagged V-corners like |x| where riders whiplash sideways (LHD = RHD)! Remember: Every Differentiable curve MUST be Continuous, yet Continuous |x| CAN fail Differentiability at sharp corners!',
    mnemonic:
      'RATE OF CHANGE + AOD RECIPE: Sphere Radius dr/dt pushes Volume dV/dt = 4πr²(dr/dt)! Logarithmic Trigger: Variable BASE raised to Variable POWER [y = (sin x)^x + x^(sin x)] → ALWAYS name u + v BEFORE taking log (log(u+v) ≠ log u + log v!!)!',
    flashcards: [
      { q: 'Critical trap differentiating y = xˣ + (sin x)ˣ cleanly:', hint: 'NEVER take log(A + B) directly!', a: 'Let u = xˣ and v = (sin x)ˣ SEPARATELY, take log on u & v individually, differentiate, then add du/dx + dv/dx!' },
      { q: 'At x = 0, examine f(x) = sin⁻¹(2x / [1 + x²]) substitution shortcut:', hint: 'Substitute x = tan θ cleanly!', a: '2tanθ/(1+tan²θ) = sin 2θ ⇒ f(x) reduces cleanly to 2 tan⁻¹ x on |x| ≤ 1 ⇒ f′(x) = 2 / (1 + x²)!' },
      { q: 'Interval where f(x) = x² − 4x + 6 is STRICTLY Increasing vs Decreasing:', hint: 'Solve f′(x) = 2x − 4 > 0!', a: 'Critical x = 2! Increasing on (2, ∞), Strictly Decreasing on (−∞, 2)!' },
    ],
    mistakes: [
      { wrong: 'Taking log directly over Addition y = u + v writing log y = log u + log v', fix: 'Log splits ONLY MULTIPLICATION log(u·v) = log u + log v — NEVER addition! Compute u′ & v′ independently!' },
      { wrong: 'Differentiating y wrt x in Parametric x = f(t), y = g(t) wrong order for d²y/dx²!', fix: 'Notice dy/dx = (dy/dt)/(dx/dt), BUT Second Derivative d²y/dx² = d/dt(dy/dx) × (1 / [dx/dt])! ALWAYS multiply that extra 1/(dx/dt)!' },
    ],
    practice: [
      { q: 'Find k so f(x) = { kx+1 if x ≤ π ; cos x if x > π } is Continuous everywhere at x = π:', opts: ['k = 0', 'k = −2/π (kπ + 1 = cos π = −1!)', 'k = 1/π'], a: 1 },
      { q: 'Maximum value of f(x) = sin x + cos x over real axis:', opts: ['1', '√2 (via a sinx + b cosx)', '2'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Inverse Trig Substitutions + Implicit & Parametric Second Derivatives',
        body: [
          'Magic Trig Substitutions: √(a²−x²) → x = a sinθ | √(a²+x²) → x = a tanθ | √(x²−a²) → x = a secθ | √[(a−x)/(a+x)] → x = a cos 2θ!',
          'Famous Second-Derivative Proof Pattern: If y = A eᵐˣ + B eⁿˣ, show y″ − (m+n)y′ + mn y = 0 directly; if y = (tan⁻¹x)², show (1+x²)² y₂ + 2x(1+x²) y₁ = 2 cleanly without messy quotient chains!',
        ],
        solved: {
          q: '5-MARK AOD CLASSIC: Prove the cylinder of maximum volume inscribed inside a sphere of fixed radius R has height h = 2R / √3.',
          steps: [
            'Draw sphere radius R enclosing cylinder radius r & height h: right triangle gives r² + (h/2)² = R² ⇒ r² = R² − h²/4.',
            'Volume V(h) = π r² h = π(R²h − h³/4). Set single-variable derivative dV/dh = π(R² − 3h²/4) = 0!',
            'Gives h² = 4R²/3 ⇒ h = 2R/√3! Second check: d²V/dh² = −3πh/2 < 0 confirming STRICT MAXIMUM!',
          ],
          a: 'r² = R² − h²/4 ⇒ V(h) = π(R²h − h³/4) ⇒ dV/dh = 0 yields Max Volume at h = 2R/√3!',
        },
        formula: 'd²y/dx² = [d/dt(y′)] / (dx/dt)   |   Increasing: f′(x) > 0   |   Local Max: f′=0, f″ < 0',
      },
      {
        heading: '3. LHD/RHD Checks & Common 5-Mark Sphere/Cone Word Shapes',
        body: [
          'Board AOD Word Shapes to Drill: Cone inscribed in Sphere (h = 4R/3) · Cone of given Slant Height l (semi-vertical angle θ = tan⁻¹√2!) · Window Rectangle + Semicircle Max Area (x = 2y)!',
        ],
        formula: 'd/dx[aˣ] = aˣ ln a   |   d/dx[logₐx] = 1/(x ln a)   |   Related Rate Chain: dV/dt = (dV/dr)(dr/dt)',
      },
    ],
  },

  'c12-math-intde': {
    story:
      'Indefinite Integration is simply Differentiation played BACKWARDS on VCR! Stuck on ∫ x² ln x dx? Use ILATE (Inverse → Log → Algebraic → Trig → Exp) so "Log" goes First (kept safe to differentiate cleanly to 1/x!) while Algebraic goes Second! Definite Integrals collapse tricky integrals instantly via King’s Property f(a+b−x) and Odd-Even Symmetry!',
    mnemonic:
      'THREE MAGIC DEFINITE KILLERS: (1) Odd Symmetry (−a to +a of Odd function) = INSTANT ZERO! (2) King’s Property (x → a + b − x, then Add I + I = 2I)! (3) Partial Fractions: Split Linear, Repeated Square (A/x + B/(x−1) + C/(x−1)²) & Quadratic (Bx+C)/(x²+k)!',
    flashcards: [
      { q: 'Evaluate ∫₀^(π/2) [√sin x / (√sin x + √cos x)] dx in 3 seconds:', hint: 'King’s property flips sin(π/2−x) = cos x & I + I = 2I!', a: 'I + I = ∫₀^(π/2) 1 dx = π/2 ⇒ I = π / 4!' },
      { q: 'Evaluate ∫ eˣ [tan⁻¹x + 1/(1+x²)] dx cleanly:', hint: 'Look for eˣ [f(x) + f′(x)] = eˣ f(x) + C!', a: 'Here f(x) = tan⁻¹x and f′(x) = 1/(1+x²) ⇒ eˣ tan⁻¹x + C!' },
      { q: 'Order & Degree of Differential Equation (d²y/dx²)³ + sin(dy/dx) = 0:', hint: 'Equation isn’t a polynomial in derivatives!', a: 'Order = 2 (highest derivative d²y/dx²); Degree = NOT DEFINED (sin(y′) breaks derivative polynomial form!).' },
    ],
    mistakes: [
      { wrong: 'Forgetting to double Limits OR take |a| in Area between Curve and Line when parts dip BELOW X-axis!', fix: 'ALWAYS sketch rough Parabola/Circle/Line FIRST, split X-axis crossings cleanly, and wrap negative areas below X-axis in |Absolute Value|!' },
      { wrong: 'Solving Linear DE dy/dx + Py = Q forgetting Integrating Factor IF = e^(∫P dx) or forgetting divide leading coeff of dy/dx', fix: 'Divide entire DE by coefficient of dy/dx FIRST so dy/dx sits ALONE with coeff 1 before extracting P & Q!' },
    ],
    practice: [
      { q: 'Area bounded cleanly inside Ellipse x²/a² + y²/b² = 1:', opts: ['πab', '4πab', '2π(a+b)'], a: 0 },
      { q: 'Integrating Factor (IF) of Linear DE: x (dy/dx) + 2y = x² (divide by x FIRST ⇒ P = 2/x!):', opts: ['e^(2x)', 'x² (= e^(2 ln x)!)', 'ln x'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Partial Fractions + Special Roots + Area Strip Method (5-Mark Key)',
        body: [
          'Special Symmetric Trig Split (∫ [px + q]/[ax² + bx + c] dx): Express Numerator = A · d/dx(Denominator) + B! First fraction integrates straight to A ln|Denom|; second completes the square cleanly!',
          'Modulus Definite Split: ∫₀⁴ |x − 2| dx MUST split right at corner x = 2: ∫₀² −(x−2)dx + ∫₂⁴ (x−2)dx = 2 + 2 = 4!',
          'Area Strategy: Prefer Vertical Strip (y_top − y_bot) dx when curves solve neatly for y; Horizontal Strip (x_right − x_left) dy when y² = 4ax Parabola cuts a slanted line!',
        ],
        solved: {
          q: '5-MARK LINEAR DE BOARD CLASSIC: Solve (1 + x²) dy/dx + 2xy = cos x given y = 0 when x = 0.',
          steps: [
            'Divide throughout by (1 + x²) to standardise: dy/dx + [2x/(1 + x²)] y = cos x / (1 + x²).',
            'Integrating Factor IF = exp(∫ [2x/(1 + x²)] dx) = exp(ln(1 + x²)) = (1 + x²)!',
            'Multiply & integrate cleanly: y · (1 + x²) = ∫ (cos x) dx = sin x + C!',
            'Plug initial condition x = 0, y = 0 ⇒ 0 = 0 + C ⇒ C = 0 ⇒ Particular Solution: y = sin x / (1 + x²)!',
          ],
          a: 'Standardise ⇒ IF = 1 + x² ⇒ y(1+x²) = sin x + C ⇒ At (0,0), y = sin x / (1 + x²)!',
        },
        formula: '∫ 1/(x²+a²) = (1/a)tan⁻¹(x/a)   |   Homogeneous DE: Put y = vx ⇒ dy/dx = v + x dv/dx',
      },
      {
        heading: '3. Three Must-Memorise √(a² ± x²) Formulas & DE Separation',
        body: [
          'Area-Under-Circle/Ellipse Golden Integral Formula: ∫ √(a² − x²) dx = (x/2)√(a² − x²) + (a²/2) sin⁻¹(x/a) + C (Used in EVERY Board Circle/Ellipse intersection Area 5-Marker!!).',
        ],
        formula: '∫√(x²±a²)dx = (x/2)√(x²±a²) ± (a²/2) ln|x + √(x²±a²)| + C',
      },
    ],
  },

  'c12-math-vecprob': {
    story:
      'Think of Vectors & 3D Lines as Drone Flight Paths in 3D Una Sky! Line L₁ leaves Launchpad a⃗₁ flying along velocity arrow b⃗₁; Line L₂ flies along b⃗₂ from a⃗₂! If they fly Parallel (b⃗₁ × b⃗₂ = 0), distance checks ⊥ gap; if Skew (non-coplanar passing at different heights!), Shortest Distance drops strictly along their common ⊥ direction (b⃗₁ × b⃗₂)! And Bayes Theorem is Reverse Detective Logic: knowing a test came back Positive, how likely was it actually Disease vs False Alarm?',
    mnemonic:
      'DIRECTION COSINES TRAP: l² + m² + n² = 1 ALWAYS (never l+m+n = 1)! Projection of a⃗ ONTO b⃗ = (a⃗ · b⃗) / |b⃗| ("Divide ONLY by length of whatever you fall ONTO!")!',
    flashcards: [
      { q: 'Line makes equal angles α with all 3 X, Y, Z positive axes! Find its Direction Cosines:', hint: 'cos²α + cos²α + cos²α = 1!', a: '3 cos²α = 1 ⇒ cos α = ±1/√3 ⇒ DC = (±1/√3, ±1/√3, ±1/√3)!' },
      { q: 'Cartesian 3D Line equation clean Check: Rewrite (2x − 4)/6 = (3 − y)/2 = (z + 1)/5 in true DR form!', hint: 'Coefficients of x, y, z MUST be +1 FIRST!', a: 'Divide 1st by 2, flip 2nd sign: (x − 2)/3 = (y − 3)/(−2) = (z + 1)/5 ⇒ Point (2, 3, −1), DR = <3, −2, 5>!' },
      { q: 'LPP Unbounded Feasible Region Extra Check (Guaranteed Board Mark!):', hint: 'Do NOT stop after plugging corners when region extends infinitely!', a: 'Graph strict half-plane Z < m (for Min) or Z > M (for Max) — ONLY no overlap with feasible region proves optimal Min/Max exists!' },
    ],
    mistakes: [
      { wrong: 'Forgetting to standardise (x − x₁)/a when x/y have negative signs like (3 − y)/2', fix: 'ALWAYS isolate positive (+1x, +1y, +1z) in numerator before reading Direction Ratios ⟨a, b, c⟩!' },
      { wrong: 'Confusing P(A | B) with P(B | A) in Bayes Theorem word problems', fix: 'Whatever condition ALREADY HAPPENED goes AFTER the vertical bar "|" inside P(Outcome | Given Clue)! Write Bag/Box prior P(Eᵢ) FIRST, then test likelihood P(A|Eᵢ)!' },
    ],
    practice: [
      { q: 'Angle between two vectors when |a⃗ × b⃗| = a⃗ · b⃗:', opts: ['30°', '45° (sinθ = cosθ ⇒ tanθ = 1!)', '90°'], a: 1 },
      { q: 'Two independent events A & B have P(A) = 0.3, P(B) = 0.6. Find P(A and NOT B):', opts: ['0.18', '0.12 (= 0.3 × (1 − 0.6)!)', '0.42'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Shortest Skew-Line Distance, Foot of ⊥ & Image in 3D Line',
        body: [
          'Skew Shortest Distance: d = | (a⃗₂ − a⃗₁) · (b⃗₁ × b⃗₂) | / |b⃗₁ × b⃗₂|! Notice if Numerator = 0, the lines INTERSECT cleanly (zero distance)! Parallel Lines Distance: d = | b⃗ × (a⃗₂ − a⃗₁) | / |b⃗|!',
          'Foot of Perpendicular from P(x₀, y₀, z₀) onto 3D Line (x−x₁)/a = (y−y₁)/b = (z−z₁)/c = λ: Take general Foot F(x₁+aλ, y₁+bλ, z₁+cλ) → solve Vector PF · b⃗ = 0 for exact λ → Image I = 2F − P!',
        ],
        solved: {
          q: '5-MARK BAYES CLASSIC: Bag I holds 3 Red, 4 Black balls; Bag II holds 5 Red, 6 Black balls. One ball drawn at random from a randomly chosen bag is RED. Probability it came from Bag II?',
          steps: [
            'Prior bag probabilities: P(E₁) = ½, P(E₂) = ½.',
            'Likelihood of Red (Event A): P(A|E₁) = 3/7; P(A|E₂) = 5/11.',
            'Bayes Ratio: P(E₂|A) = [½ · 5/11] / [½ · 3/7 + ½ · 5/11] = (5/11) / [(33 + 35)/77] = (35/77) / (68/77) = 35 / 68!',
          ],
          a: 'P(Bag II | Red) = (½·5/11) / [½(3/7 + 5/11)] = 35 / 68!',
        },
        formula: 'Projection a⃗ on b⃗ = (a⃗·b⃗)/|b⃗|   |   |a⃗×b⃗|² + (a⃗·b⃗)² = |a⃗|²|b⃗|²   |   E(X) = Σ xᵢpᵢ',
      },
      {
        heading: '3. LPP 3-Step Board Key & Random Variable Expectation/Variance',
        body: [
          'Bayes Tree Diagram Tip: Draw two clean branches E₁, E₂ splitting into Red/Black — visually prevents numerator swap!',
          'Probability Distribution Validity Check: Every pᵢ ≥ 0 AND ∑pᵢ = 1! Mean μ = ∑ xᵢ pᵢ.',
        ],
        formula: 'Independent Check: P(A∩B) = P(A)·P(B)   |   Area Triangle = ½ |AB × AC|',
      },
    ],
  },

  'c12-bio-repro': {
    labId: 'bio',
    story:
      'Think of Flower vs Human Reproduction as Precision Timing Engineering! Anther builds 4 Pollens per single Pollen Mother Cell (Meiosis), whereas Ovary keeps just ONE functional Megaspore out of 4 dividing by 3 MITOSIS rounds into the famous 7-Celled, 8-Nucleated Embryo Sac! Inside Humans, Day-14 LH Surge explodes the Graafian Follicle sending Corpus Luteum to pump Progesterone (literally "Pro-Gestation" Pregnancy Guard)!',
    mnemonic:
      'FLOWER DOUBLE FERTILISATION NUMBERS: Diploid (2n) Zygote = 1 Egg (n) + 1 Male Gamete (n)! Triploid (3n) PEN (Endosperm Food) = 2 Polar Nuclei (n+n) + 1 Male Gamete (n)! SPERM PATHWAY: "SEVEN UP" = Seminiferous Tubules → Epididymis → Vas deferens → Ejaculatory duct → Urethra → Penis!',
    flashcards: [
      { q: 'How many Meiotic divisions build 100 Rice Grains (100 seeds)?', hint: '100 Pollen grains = 100/4 = 25 Meiosis; 100 Eggs = 100 Meiosis!', a: '100 + 25 = 125 Meiotic Divisions total! (Wait: 100 seeds need 100 male + 100 female gametes!).' },
      { q: 'Compare True Fruit (Mango), False Fruit (Apple/Strawberry/Cashew) & Parthenocarpic Fruit (Banana):', hint: 'Thalamus participates in False Fruits; Seedless develops without fertilisation!', a: 'True = Ovary alone; False = Thalamus swells too (Apple/Strawberry/Cashew); Parthenocarpic = ZERO fertilisation (Seedless Banana)!' },
      { q: 'Compare Spermatogenesis vs Oogenesis timeline & gamete counts per primary cell:', hint: 'Primary Spermatocyte makes 4 equal sperms; Primary Oocyte makes ONLY 1 big Ovum + Polar Bodies!', a: 'Sperm begins ONLY at Puberty (4 sperms/PMC); Egg begins BEFORE BIRTH in Foetus halting at Prophase-I & makes 1 Ovum + 2 Polar Bodies!' },
    ],
    mistakes: [
      { wrong: 'Claiming Endosperm Triploid 3n persists in ALL mature seeds', fix: 'Non-Albuminous seeds (Pea, Groundnut, Beans) consume all Endosperm completely; Albuminous seeds (Wheat, Maize, Castor, Coconut!) retain Endosperm! Black Pepper/Beet also retain leftover Nucellus (Perisperm)!' },
      { wrong: 'Writing wrong hormone peak triggering Ovulation at Day 14', fix: 'Sudden mid-cycle LH SURGE (assisted by FSH) ruptures Graafian follicle cleanly on Day 14 releasing Secondary Oocyte (NOT fully mature Ovum until sperm enters!)!' },
    ],
    practice: [
      { q: 'Middle piece of Human Sperm packs coiled Mitochondria supplying energy for motility, whereas Acrosome holds:', opts: ['Fructose sugar', 'Hydrolytic Enzymes (Hyaluronidase) melting egg Zona Pellucida!', 'Haploid nucleus'], a: 1 },
      { q: 'ART technique transferring in-vitro early embryo up to 8-blastomere stage straight into Fallopian Tube:', opts: ['IUT (>8 blastomeres into Uterus!)', 'ZIFT (Zygote Intra-Fallopian Transfer!)', 'GIFT (Gamete only!)'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Menstrual Cycle Phases, Placental Hormones & ART Abbreviations',
        body: [
          '4 Menstrual Phases (28 Days): (1) Menstrual Phase (Days 1–5, low Progesterone sheds endometrium); (2) Follicular/Proliferative (Days 6–13, FSH matures follicle pumping Oestrogen); (3) Ovulatory Day 14 (LH Peak!); (4) Luteal/Secretory (Days 15–28, Corpus Luteum secretes Progesterone maintaining pregnancy wall)!',
          'Human Placenta Exclusive Hormones (ONLY during Pregnancy!): hCG, hPL & Relaxin (plus Oestrogen & Progesterone)! Parturition ("Foetal Ejection Reflex") runs via Oxytocin positive-feedback loop!',
          'Copper-releasing IUDs (CuT, Cu7, Multiload 375) suppress Sperm MOTILITY & fertilising capacity; Hormone IUDs (LNG-20, Progestasert) make uterus hostile for implantation!',
        ],
        solved: {
          q: 'Distinguish Geitonogamy vs Xenogamy & explain why Cleistogamous flowers (Oxalis/Viola) assure seed set even without bees.',
          steps: [
            'Geitonogamy transfers pollen from one flower to ANOTHER flower ON THE SAME PLANT — functionally Cross-pollination (uses pollinators) YET genetically identical to Self-pollination!',
            'Xenogamy transfers pollen between TWO DIFFERENT plants (ONLY true genetic variation!).',
            'Cleistogamous flowers NEVER open at all → anthers & stigma lie hugging inside closed buds guaranteeing 100% self-fertilised seed set even with zero pollinators!',
          ],
          a: 'Geitonogamy = same plant (genetically self!); Xenogamy = different plants (new variation!); Cleistogamous closed buds guarantee 100% seed set!',
        },
        formula: 'Apomixis = Seed without Fertilisation (Citrus/Grasses keep Hybrid vigor!)   |   Colostrum = Rich in IgA Antibodies!',
      },
      {
        heading: '3. Sexually Transmitted Infections (STIs) & Contraception Summary',
        body: [
          'Early STI Detection Matters: Hepatitis-B, Genital Herpes & HIV remain INCURABLE; early bacterial STIs (Syphilis, Gonorrhoea, Chlamydiasis) cure completely with antibiotics! MTP Legal Window in India = Safe in 1st Trimester (< 12 weeks).',
        ],
        formula: 'Lactational Amenorrhoea (up to 6 months intense breastfeeding) · Saheli = Non-steroidal Once-a-Week Pill (CDRI Lucknow)!',
      },
    ],
  },

  'c12-bio-genetics': {
    labId: 'bio',
    story:
      'Think of Central Dogma as a Michelin Kitchen! Master Cookbook (DNA) NEVER leaves the safe vault (Nucleus). So RNA Polymerase makes a quick disposable photocopy recipe (mRNA via Transcription) and carries it out to Ribosome Chefs! tRNA Waiters read 3-letter Codon tickets carrying matching Amino Acids to weave finished Protein dishes — while Lac Operon switches the kitchen ON ONLY when tasty Lactose arrives!',
    mnemonic:
      'STOP CODONS: "U Are Annoying (UAA), U Go Away (UGA), U Are Gone (UAG)"! START CODON = AUG (Codes Methionine + Initiator)! Chromosomal Syndromes: Down (+21 Trisomy) · Klinefelter (47, XXY) · Turner (45, XO Sterile Female)!',
    flashcards: [
      { q: 'Chargaff DNA Rule Numerical: Double-stranded DNA carries 22% Cytosine. Compute % Adenine!', hint: '%G = %C = 22%; remaining 56% splits cleanly A = T!', a: 'C = G = 22% (44% total) ⇒ A + T = 56% ⇒ Adenine A = 28%!' },
      { q: 'Why does Sickle-Cell Anaemia swap just 1 single Glutamic Acid → Valine at β-Globin pos 6?', hint: 'Point mutation flips GAG → GUG!', a: 'Single nucleotide point mutation switches GAG → GUG swapping hydrophilic Glu into hydrophobic Val, stiffening RBCs at low O₂!' },
      { q: 'In Lac Operon, what literally binds the Repressor Protein to switch z, y, a genes ON?', hint: 'Allolactose/Lactose acts as Inducer!', a: 'Lactose (Allolactose Inducer) binds Repressor protein changing its shape so it CANNOT block Operator ⇒ RNA Polymerase transcribes β-galactosidase (z), Permease (y), Transacetylase (a)!' },
    ],
    mistakes: [
      { wrong: 'Confusing Haemophilia & Colourblindness inheritance (Mother → Son vs Father → Son)', fix: 'X-Linked Recessive! Father NEVER passes his X gene to his SON (gives Y!) — it hops Crisscross: Carrier Mother → 50% of Sons!' },
      { wrong: 'Adding U (Uracil) inside DNA or writing 3′→5′ synthesis direction', fix: 'BOTH DNA Polymerase & RNA Polymerase synthesise strictly 5′ → 3′ ONLY! Eukaryotic Split Genes slice useless Introns leaving joined Exons via Splicing (+ 5′-Methyl-G Cap + 3′-Poly-A Tail)!' },
    ],
    practice: [
      { q: 'Classic Experiment by Hershey & Chase (1952) proved DNA (NOT Protein) is Genetic Material using:', opts: ['S. pneumoniae mice', 'Bacteriophage labeled with Radioactive ³²P (DNA) & ³⁵S (Protein coat)!', 'Heavy ¹⁵N Meselson-Stahl'], a: 1 },
      { q: 'Pedigree Trap: Normal parents produce a diseased daughter. Trait MUST be:', opts: ['X-linked Dominant', 'Autosomal Recessive! (Healthy parents both heterozygous carriers!)', 'Y-linked'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Linkage, Incomplete Dominance, Replication Fork & Eukaryotic RNA Processing',
        body: [
          'Incomplete Dominance (Snapdragon Antirrhinum): Red RR × White rr → Pink Rr F₁ → 1 Red : 2 Pink : 1 White F₂ (Phenotype = Genotype 1:2:1!). Co-dominance (AB Blood Group IᴬIᴮ expresses BOTH sugars!).',
          'DNA Packaging (2.2 metres inside 10⁻⁶ m Nucleus!): Negatively charged DNA (− phosphate) wraps ~200 bp tightly around 8 Positively-charged Histone beads (Lysine & Arginine!) forming Nucleosomes ("Beads-on-String")!',
          'Eukaryotic 3 RNA Polymerases: Pol-I = rRNA (28S, 18S, 5.8S); Pol-II = hnRNA → mRNA; Pol-III = tRNA, 5srRNA, snRNA!',
        ],
        solved: {
          q: 'If Template strand runs 3′-ATGCATGCATGC-5′, write (a) Coding Strand and (b) transcribed mRNA sequence!',
          steps: [
            'Remember mRNA matches CODING strand identically, simply replacing T → U! (Template pairs A↔U, T↔A, G↔C, C↔G!).',
            '(a) Coding DNA Strand complements Template: 5′-TACGTACGTACG-3′.',
            '(b) Transcribed mRNA replaces T with U: 5′-UACGUACGUACG-3′!',
          ],
          a: 'Coding DNA = 5′-TACGTACGTACG-3′; mRNA = 5′-UACGUACGUACG-3′!',
        },
        formula: 'VNTR DNA Fingerprinting (Alec Jeffreys): Southern Blot + Satellite Probe   |   Morgan = Drosophila Linkage',
      },
      {
        heading: '3. Pedigree Symbols Quick Crack + Human Genome (HGP) Numbers',
        body: [
          '2-Second Pedigree Key: Trait skips generations → RECESSIVE! Every generation affected → DOMINANT! Autosomal Recessive = unaffected parents have affected kid; X-linked Recessive = affects far more Males (Crisscross Mother → Son)!',
          'HGP Highlights: 3.16 Billion bp (~3164.7 million); ~30,000 genes; Chromosome 1 largest (2968 genes), Y smallest (231 genes); < 2% codes proteins! 99.9% DNA identical across ALL humans!',
        ],
        formula: '14–16% Polygenic traits (Skin color, Height) · Pleiotropy = 1 gene controls multiple traits (Phenylketonuria)!',
      },
    ],
  },

  'c12-bio-health': {
    labId: 'bio',
    story:
      'Think of Human Immunity like City Security! Barriers (Skin, Stomach Acid, Tears) are Border Gates (Innate!). B-Cells are Missile Factories manufacturing specific Antibody Soldiers (H₂L₂ Y-shaped proteins — IgG crosses Placenta, IgA shields breastmilk, IgE triggers Sneezing Allergies!). T-Cells are Special Forces checking IDs and calling B-Cells to battle!',
    mnemonic:
      'FOUR IMMUNOGLOBULIN JOBS: "IgG = Guard Crosses Placenta · IgA = Mother’s Colostrum Milk · IgE = Explosive Allergy (Histamine!) · IgM = Massive First Responder!" SEWAGE STEPS: Primary = PHYSICAL Filtering + Settling; Secondary = BIOLOGICAL Aerobic Flocs (BOD Drops!!) → Anaerobic Digester (Biogas CH₄)!',
    flashcards: [
      { q: 'Infective stage of Plasmodium (Malaria) injected by Female Anopheles Mosquito vs toxin causing chills:', hint: 'Sporozoite enters Liver first; RBC rupture drops Haemozoin!', a: 'Sporozoites enter bloodstream → reproduce in Liver → rupture RBCs releasing toxic Haemozoin every 3–4 days!' },
      { q: 'Why does HIV AIDS cause fatal opportunistic infections (TB/Toxoplasma) over years?', hint: 'HIV Reverse Transcriptase copies Viral RNA → DNA inside Helper T-Cells (T_H)!', a: 'HIV selectively infects & destroys Helper T-lymphocytes (CD4 cells), collapsing both Cell-Mediated & Antibody Immunity!' },
      { q: 'Match Bioactive Microbes: Statins, Cyclosporin-A, Streptokinase, Swiss Cheese holes:', hint: 'Monascus purpureus · Trichoderma polysporum · Streptococcus · Propionibacterium!', a: 'Statins (Cholesterol down = Monascus yeast); Cyclosporin-A (Organ Transplant immunosuppressant = Trichoderma); Streptokinase (Clot-buster = Streptococcus); Swiss Cheese big CO₂ holes = Propionibacterium sharmanii!' },
    ],
    mistakes: [
      { wrong: 'Calling Vaccination PASSIVE Immunity or Antivenom ACTIVE Immunity!', fix: 'Vaccination/Weakened Pathogen teaches YOUR OWN body to make Memory Cells = ACTIVE Immunity (slow, long-lasting)! Ready-made Tetanus Toxoid / Snake Antivenom antibodies = PASSIVE Immunity (instant, short-lived)!' },
      { wrong: 'Writing Widal Test for AIDS or ELISA for Typhoid!', fix: 'Typhoid (Salmonella typhi) = Widal Test! AIDS (HIV) = ELISA Test! Cancer imaging = Biopsy + CT/MRI!' },
    ],
    practice: [
      { q: 'High BOD (Biochemical Oxygen Demand) measured in river water indicates:', opts: ['Pure mineral drinking water', 'HIGH organic sewage pollution (Microbes burning up dissolved O₂!)', 'Zero bacteria'], a: 1 },
      { q: 'Biocontrol fungus attacking plant-pathogen root fungi cleanly vs narrow-spectrum virus killing ONLY insect pests:', opts: ['Trichoderma (Root Fungus) & Baculoviruses Nucleopolyhedrovirus (Species-specific IPM!)', 'Rhizobium & Penicillium', 'Azotobacter & Saccharomyces'], a: 0 },
    ],
    extraPages: [
      {
        heading: '2. Cancer (Contact Inhibition Loss), Drugs (Opioids/Cannabinoids) & Addiction',
        body: [
          'Normal cells divide stopping cleanly upon touching neighbors (Contact Inhibition) — Cancer cells lose Contact Inhibition building Benign (localised) or deadly Malignant tumors spreading via Metastasis!',
          'Three Drug Families: (1) Opioids (Morphine/Heroin "Smack" from Poppy Papaver somniferum → depressant slowing CNS/gut); (2) Cannabinoids (Hashish/Marijuana from Cannabis sativa → hits cardiovascular system!); (3) Coca Alkaloids (Cocaine "Crack" from Erythroxylum coca → blocks Dopamine reuptake sparking euphoria/hallucinations)!',
        ],
        solved: {
          q: 'Explain Primary vs Secondary Sewage Treatment cleanly and show why Activated Sludge digests anaerobically.',
          steps: [
            '1) Primary (Physical): Sequential filtration removes floating plastic + sedimentation settles Soil/Grit as Primary Sludge; liquid Effluent moves on.',
            '2) Secondary (Biological): Effluent churned mechanically with O₂ lets Aerobic Bacterial+Fungal FLOCS consume dissolved organic waste rapidly (collapsing BOD cleanly!).',
            '3) Flocs settle cleanly as Activated Sludge: tiny sample pumps back as INOCULUM, main bulk enters Anaerobic Sludge Digester generating Biogas (CH₄ + H₂S + CO₂)!',
          ],
          a: 'Primary = Filter & Grit Settle; Secondary = Aerobic Flocs slash BOD → Activated Sludge anaerobically yields Biogas!',
        },
        formula: 'Bacillus thuringiensis (Bt) kills Caterpillar larvae · Mycorrhiza (Glomus) absorbs Phosphorus + prevents root rot!',
      },
      {
        heading: '3. Biofertilisers + Lymphoid Organs (Bone Marrow / Thymus vs Spleen/MALT)',
        body: [
          'Primary Lymphoid Organs (Bone Marrow + Thymus) mature virgin B/T lymphocytes! Secondary Organs (Spleen = Graveyard of RBCs + Lymph Nodes + MALT = 50% body lymphoid tissue!) catch antigens triggering real battles!',
        ],
        formula: 'Free N₂ Fixers = Azospirillum, Azotobacter · Symbiotic = Rhizobium · Paddy Cyanobacteria = Anabaena/Nostoc/Oscillatoria!',
      },
    ],
  },

  'c12-bio-biotecheco': {
    labId: 'bio',
    story:
      'Think of Recombinant DNA like Cut-Copy-Paste Genetic Word Processing! Molecular Scissors (EcoRI cutting GAATTC between G & A leaving sticky overhangs!) snip a Human Insulin gene cleanly AND slice open a tiny Bacterial Plasmid ring; Molecular Glue (DNA Ligase) seals them together; Heat-Shock + Ca²⁺ invites bacteria to print Human Insulin inside giant fermenting bioreactors!',
    mnemonic:
      'PCR STEPS: "De-Anneal-Extend!" (1) Denaturation 94°C (Melts dsDNA!); (2) Annealing ~55°C (Primers hug ends!); (3) Extension 72°C (Heat-proof Taq Polymerase from Thermus aquaticus builds 2ⁿ copies = 1 Billion in 30 cycles!)! Cry Genes: CryIAc & CryIIAb kill Cotton Bollworm; CryIAb kills Corn Borer!',
    flashcards: [
      { q: 'Why does DNA migrate purely toward the RED ANODE (+) in Gel Electrophoresis?', hint: 'Phosphate sugar backbone charge + Agarose sieving!', a: 'DNA Phosphate groups carry NEGATIVE charge → moves towards +ve Anode through Agarose gel (Smaller fragments race farthest! Stained Orange with Ethidium Bromide under UV!).' },
      { q: 'Distinguish Exponential Growth (dN/dt = rN, J-curve) vs Realistic Logistic Growth (S-curve):', hint: 'Unlimited Food vs Carrying Capacity K!', a: 'Unlimited resources give J-shaped Exponential growth; Real nature limits growth at Carrying Capacity K producing Sigmoid Logistic dN/dt = rN[(K−N)/K]!' },
      { q: 'Rivets Popper Hypothesis (Paul Ehrlich) explains what about Biodiversity?', hint: 'Aeroplane wings losing critical vs non-critical rivets!', a: 'Species are aeroplane rivets — popping minor passengers hurts slightly, BUT losing Keystones (wing rivets!) crashes the entire ecosystem!' },
    ],
    mistakes: [
      { wrong: 'Claiming Bt Toxin kills the Bacillus thuringiensis bacterium itself!', fix: 'Inside Bacteria, Bt protein exists as INACTIVE Protoxin crystal! Only inside the ALKALINE gut of insect caterpillar larvae does Protoxin dissolve & punch gut pores!' },
      { wrong: 'Using Inverted Energy Pyramid in Sea/Tree ecosystems', fix: 'Pyramid of Biomass CAN invert in Sea (tiny Phytoplankton outbred fast feeding heavy Fish), Pyramid of Number in Tree can invert, BUT PYRAMID OF ENERGY IS ALWAYS 100% UPRIGHT!' },
    ],
    practice: [
      { q: 'To insert Insulin cleanly via pBR322 BamHI site, successfully Recombinant colonies turn:', opts: ['Resistant to BOTH Ampicillin & Tetracycline', 'Ampicillin Resistant ONLY (sensitive to Tetracycline — Insertional Inactivation!)', 'Tetracycline Resistant only'], a: 1 },
      { q: 'Eli Lilly created Humulin human Insulin (1983) by assembling which polypeptide chains inside E. coli separately:', opts: ['C-peptide alone', 'Chains A & B linked afterwards via Disulphide bonds!', 'Pro-insulin uncut'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Competent Host, RNAi Nematode Cure, Gene Therapy & Species-Area',
        body: [
          'Making Bacterial Host Competent: Treat with divalent Ca²⁺ (pores up cell wall) → Incubate on Ice → sudden 42°C Heat Shock → back onto Ice! Animals use Micro-injection; Plants use Biolistics / Gene Gun (Gold/Tungsten microparticles!) + Disarmed Agrobacterium Ti Plasmid!',
          'First Clinical Gene Therapy (1990): 4-yr girl with ADA Deficiency got functional ADA cDNA via Retrovirus into her lymphocytes (permanent cure ONLY if introduced at early embryonic marrow stage!).',
          'RNA Interference (RNAi) silences parasitic Nematode Meloidegyne incognitia mRNA inside Tobacco roots cleanly using sense + antisense dsRNA!',
        ],
        solved: {
          q: '5-MARK ECOLOGY MASTER: State Population Interaction signs (+, −, 0) for Mutualism, Commensalism, Parasitism, Competition & Brood Parasitism with examples!',
          steps: [
            '1) Mutualism (+, +): Lichens, Mycorrhiza, Fig-Wasp pollination, Ophrys Orchid-Bee pseudocopulation!',
            '2) Commensalism (+, 0): Orchid Epiphyte on Mango branch, Barnacles on Whale back, Cattle Egret + Grazing Cattle, Clownfish in Sea Anemone!',
            '3) Parasitism (+, −): Cuscuta on hedge plant (lost chlorophyll!), Liver fluke, Lice, & Koel laying eggs inside Crow’s nest (Brood Parasitism!).',
            '4) Competition (−, −): Abingdon Tortoise wiped out on Galapagos by faster Goats (Gause Exclusion!). Amensalism (−, 0): Penicillium killing bacteria cleanly!',
          ],
          a: 'Mutualism (+,+), Commensalism (+,0), Parasitism/Predation (+,−), Competition (−,−), Amensalism (−,0)!',
        },
        formula: 'Species-Area: log S = log C + Z log A (Z = 0.1–0.2 small · 0.6–1.2 Continent!)   |   NPP = GPP − R',
      },
      {
        heading: '3. Decomposition Steps + Productivity & Sacred Groves Conservation',
        body: [
          '5 Decomposition Steps: Fragmentation (Earthworm detritivores) → Leaching → Catabolism (Bacterial/Fungal enzymes) → Humification (Dark colloidal humus nutrient vault!) → Mineralisation (Warm moist O₂-rich soil speeds it; Lignin/Chitin & Cold anaerobiosis slow it!).',
          'In-Situ Conservation (Protect right at Home: National Parks, Biosphere Reserves, Sacred Groves!) vs Ex-Situ (Take outside to save urgently: Cryopreservation −196°C Liquid N₂, Seed Banks, Botanical Gardens)!',
        ],
        formula: 'Evil Quartet Biodiversity Loss: Habitat Fragmentation · Over-Exploitation · Alien Invasions (Nile Perch/Parthenium) · Co-Extinctions!',
      },
    ],
  },
}
