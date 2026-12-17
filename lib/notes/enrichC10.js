/* ─── CLASS 10 DEEP EXAM NOTES, EASY STORIES, FLASHCARDS & MISTAKE BUSTERS ───
   Expands every Class 10 chapter to 3 comprehensive Board pages alongside
   Zero-Jargon Everyday Stories, Memory Hacks, Flashcards & Multi-MCQs. */

export const ENRICH_C10 = {
  'c10-phy-light': {
    story:
      'Imagine a regiment of soldiers marching shoulder-to-shoulder from hard concrete onto deep mud at a slanted angle! The soldier hitting mud first slows down while the outside soldier keeps marching fast — causing the whole row to wheel sideways TOWARDS the normal. That is Refraction in one image! Glass/water only slows light down (v = c/n); frequency ν stays faithful forever because beats per second never break at the border.',
    mnemonic:
      'G-A-S Light Rule: Glass/Water = Denser (Slows, bends Towards normal) | Air = Rarer (Speeds up, bends Away)! And Mirror = "Minus" (m = −v/u), Lens = "Love +ve" (m = +v/u)!',
    flashcards: [
      { q: 'Which quantity NEVER changes when light crosses from air into glass?', hint: 'Wave pulses crossing boundary per second stay equal.', a: 'Frequency (ν) stays constant; Wavelength λ & Speed v shrink to 1/n.' },
      { q: 'Convex Lens vs Concave Mirror: Which ONLY gives virtual diminished image?', hint: 'Think of divergent optical element.', a: 'Concave Lens AND Convex Mirror ALWAYS form Virtual, Erect, Diminished images for real objects.' },
      { q: 'Two lenses +3.5 D and −1.5 D touch in contact. What is net Focal Length?', hint: 'Add powers algebraically, then invert in cm!', a: 'P = +2.0 D ⇒ f = 100 / 2.0 = +50 cm (Converging Convex combination).' },
      { q: 'Diamond refractive index = 2.42. What does that literally mean?', hint: 'Compare speed in vacuum c vs v.', a: 'Light travels 2.42 times SLOWER inside diamond than in vacuum (v = c / 2.42).' },
    ],
    mistakes: [
      { wrong: 'Using m = +v/u for a Concave Mirror numerical', fix: 'Mirrors ALWAYS use m = −v/u with 1/v + 1/u = 1/f; only Lenses use m = +v/u with 1/v − 1/u = 1/f.' },
      { wrong: 'Calculating Power P = 100/f using f = +20 instead of metres or forgetting sign', fix: 'Convert f to metres (or 100/f_cm) AND explicitly write "+" or "−" before Dioptre (D).' },
    ],
    practice: [
      { q: 'An object placed at 20 cm from a convex lens of f = +10 cm forms its image at:', opts: ['+20 cm (Real, same size)', '−20 cm (Virtual)', '+10 cm at focus'], a: 0 },
      { q: 'Ray enters Glass (n=1.5) from Air along the Normal (i = 0°). Angle of refraction r is:', opts: ['45°', '0° (Undeflected)', '90°'], a: 1 },
    ],
    extraPages: [
      {
        heading: '3. Complete 6-Position Mirror & Lens Quick-Predict Board Table',
        body: [
          'At ∞ → Focus F (Point size, Real). Beyond 2F → Between F & 2F (Diminished). At 2F → At 2F (EXACT Same Size! Classic Board MCQ!).',
          'Between F & 2F → Beyond 2F (Enlarged, Projector!). At F → At ∞ (Headlight parallel beam!). Inside F (P ↔ F) → Behind mirror / Same side of lens (Virtual, Erect, Magnified!).',
          'Examiner Diagram Shortcut: Always trace ANY two of the 4 standard rays — (1) Parallel → passes F; (2) Through C / Optical Centre O → goes straight undeviated!',
        ],
        solved: {
          q: 'A convex lens of f = 15 cm forms a real inverted image 3× magnified. Find object distance u and image distance v.',
          steps: [
            'Real & inverted ⇒ m = −3 (Magnification for lens m = +v/u = −3 ⇒ v = −3u).',
            'Substitute in Lens Formula 1/v − 1/u = 1/f with f = +15 cm: 1/(−3u) − 1/u = 1/15.',
            'Combine LHS: −4/(3u) = 1/15 ⇒ 3u = −60 ⇒ u = −20 cm; thus v = −3(−20) = +60 cm.',
          ],
          a: 'm = −3 ⇒ v = −3u. Plugging into 1/v − 1/u = 1/15 gives −4/(3u) = 1/15 ⇒ u = −20 cm (object 20 cm left) and v = +60 cm (real image 60 cm right).',
        },
        boxTitle: 'Refractive Index Speed Ratio Trap ★',
        boxText: 'n₂₁ = n₂ / n₁ = v₁ / v₂! Notice "2 with respect to 1" puts medium 2 in NUMERATOR of n, but DENOMINATOR of speed v!',
        formula: 'n = c/v   |   n₂₁ = sin i / sin r   |   1/v − 1/u = 1/f (Lens)',
      },
    ],
  },

  'c10-phy-eye': {
    story:
      'Think of eye Ciliary Muscles like a tiny camera auto-focus ring: when relaxed (looking at distant stars), the lens flattens thin so focal length rises. Reading tiny textbook text squeezes ciliary muscles tight, bulging the lens thick (Power Up!). If your eyeball stretches slightly oval from too much close screen time, parallel rays crash IN FRONT of the retina (Myopia) — so Concave glasses spread rays apart slightly before hitting the lens!',
    mnemonic:
      'MY-opia = MY close things are clear (Far is blurry → Fix with CONCAVE −D)! HYPER = Far is HYPER-clear (Near is blurry → Fix with CONVEX +D)! VIBGYOR: Violet Bends Most (Smallest λ), Red Races Least (Biggest λ)!',
    flashcards: [
      { q: 'Why does the sky appear DARK instead of blue to astronauts in space?', hint: 'Blue sky needs air molecules to scatter sunlight!', a: 'Space has NO atmosphere / particles to scatter short blue wavelengths (no Rayleigh scattering).' },
      { q: 'Why does the Sun appear Oval at sunrise/sunset and stay visible 2 mins early?', hint: 'Light bends curving downward through denser lower air layers.', a: 'Atmospheric Refraction bends lower rays more than upper rays (apparent flattening + 2-min early/late Sun).' },
      { q: 'Presbyopia happens in elderly eyes because:', hint: 'Think about lens flexibility & muscle strength with age.', a: 'Ciliary muscles weaken AND crystalline eye lens loses flexibility → Bifocal lens needed!' },
    ],
    mistakes: [
      { wrong: 'Writing "Stars twinkle due to scattering of light"', fix: 'Stars twinkle strictly due to CONTINUOUS ATMOSPHERIC REFRACTION of starlight through shifting turbulent air layers!' },
      { wrong: 'Confusing Rainbow Dispersion with Tyndall Scattering', fix: 'Rainbow involves: (1) Refraction + Dispersion entering raindrop, (2) Internal Reflection at back wall, (3) Refraction exiting!' },
    ],
    practice: [
      { q: 'Which colour deviates LEAST through a triangular glass prism?', opts: ['Violet', 'Green', 'Red'], a: 2 },
      { q: 'Student sitting on back bench cannot read the blackboard cleanly. Defect & corrective lens:', opts: ['Myopia · Concave Lens (−)', 'Hypermetropia · Convex (+)', 'Cataract'], a: 0 },
    ],
    extraPages: [
      {
        heading: '2. Glass Prism Dispersion, Newton’s Recombination & Rainbows',
        body: [
          'Unlike a parallel glass slab (where emergent ray exits parallel), a Triangular Prism has inclined faces so the Emergent Ray bends towards the thick base by Angle of Deviation (D).',
          'White light splits into VIBGYOR because each colour travels at a slightly different speed inside glass (Violet slowest → highest refractive index → deviates MOST; Red fastest → deviates LEAST).',
          'Isaac Newton placed an IDENTICAL second Prism INVERTED behind the first: all 7 colours recombined back into pure White Light — proving sunlight itself holds 7 colours!',
        ],
        solved: {
          q: 'A Hypermetropic person has Near Point N = 1 m (instead of normal 25 cm). Find Power of Convex spectacles needed to read comfortably at 25 cm.',
          steps: [
            'Book placed at normal u = −25 cm = −0.25 m should appear virtually at person’s own near point v = −1 m.',
            'Apply Lens Formula: 1/f = 1/v − 1/u = 1/(−1) − 1/(−0.25) = −1 + 4 = +3.0 m⁻¹.',
            'Since P = 1/f(m), Power P = +3.0 D (Convex converging lens!).',
          ],
          a: 'u = −0.25 m, v = −1.0 m ⇒ 1/f = −1 + 4 = +3 D ⇒ Convex lens of +3.0 Dioptre.',
        },
        boxTitle: 'Cataract vs Scattering Trap ★',
        boxText: 'Milk-white cloudy membrane forming over elderly eye lens = Cataract (cured ONLY by surgery — glasses cannot fix!). Fine smoke/fog dust scattering beam visible in dark canopy = Tyndall Effect!',
        formula: 'P = 1/f(m)   |   Near Point D = 25 cm   |   Rainbow Steps: Refract+Disperse → Reflect → Refract',
      },
      {
        heading: '3. Atmospheric Refraction Trio & Red Sunsets Numerical Check',
        body: [
          'Why Planets DO NOT Twinkle: Stars are so distant they act as single point sources (tiny wobble makes huge brightness flicker). Planets sit much closer → behave as a bundle of thousands of point sources whose random wobbles average cleanly to ZERO!',
          'Noon Sun looks White (minimal air path → little scattering); Evening Sun travels through thick horizontal air layer scattering ALL blue away, leaving glowing Red-Orange reaching your eyes!',
        ],
        formula: 'Advance Sunrise + Delayed Sunset = +4 Minutes extra daylight daily via Atmospheric Refraction!',
      },
    ],
  },

  'c10-phy-electricity': {
    labId: 'circuit',
    story:
      'Think of an Electric Circuit like a busy water park slide: Voltage (V) is how steep the water pump lifts water uphill; Current (I) is gallons per second flowing past a turnstile; Resistance (R) is how narrow & rocky the pipe is! Put two pipes end-to-end (SERIES) → water faces BOTH bottlenecks so same trickling I passes through everything. Put pipes side-by-side (PARALLEL) → full V pressure pushes wide multi-lane traffic so total resistance DROPS below the smallest branch!',
    mnemonic:
      'V = I × R ("Victory Is Real")! Series = Same Current I, Split Voltage! Parallel = Same Voltage V, Split Current! Bulb Series Trap: "HIGHER OHM GLOWS BRIGHTER IN SERIES (60W > 100W)!"',
    flashcards: [
      { q: 'Copper wire of 5 Ω is melted and recast to HALF its original length (volume fixed). New R?', hint: 'R ∝ L² when volume is fixed!', a: 'R_new = (1/2)² × 5 = 1.25 Ω (quartered!).' },
      { q: 'Why is Tungsten chosen for bulb filaments and Nichrome for heater coils?', hint: 'Check melting point vs oxidation & resistivity.', a: 'Tungsten has huge 3380°C melting point + N₂/Ar gas stops burning; Nichrome (alloy) has HIGH ρ and DOES NOT oxidise red-hot!' },
      { q: 'Why never attach an Ammeter in Parallel across a battery?', hint: 'Ammeter has near-zero internal resistance.', a: 'Tiny resistance causes massive short-circuit current burning the ammeter coil instantly!' },
    ],
    mistakes: [
      { wrong: 'Claiming "100W bulb always glows brighter than 60W bulb even in Series"', fix: 'From R = V²/P_rated, a 60W bulb has HIGHER resistance! In Series (same I), P_actual = I²R makes the 60W bulb glow BRIGHTER!' },
      { wrong: 'Doubling wire length L means Resistance doubles when stretched', fix: 'Wait! Stretching keeps Volume AL constant ⇒ area halves when L doubles ⇒ R = ρL/A becomes 2 / (½) = 4 TIMES (n²R)!' },
    ],
    practice: [
      { q: 'Three resistors 2 Ω, 3 Ω, 6 Ω join in PARALLEL. Net equivalent resistance R_p is:', opts: ['11 Ω', '1 Ω', '0.5 Ω'], a: 1 },
      { q: 'A heater rated 1500 W runs 4 hours daily for 30 days @ ₹5/kWh. Monthly electricity bill is:', opts: ['₹900', '₹450', '₹180'], a: 0 },
    ],
    extraPages: [
      {
        heading: '2. Series vs Parallel Complete Derivation & Power Ratios',
        body: [
          'Series Proof: Total V = V₁ + V₂ + V₃ ⇒ IR_s = IR₁ + IR₂ + IR₃ ⇒ R_s = R₁ + R₂ + R₃ (Net R exceeds the biggest single resistor!).',
          'Parallel Proof: Total I = I₁ + I₂ + I₃ ⇒ V/R_p = V/R₁ + V/R₂ + V/R₃ ⇒ 1/R_p = 1/R₁ + 1/R₂ + 1/R₃ (Net R is strictly SMALLER than the smallest branch!).',
          'Commercial Energy Unit (1 Unit on Home Meter) = 1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ Joules!',
        ],
        solved: {
          q: 'How many 176 Ω resistors (connected in Parallel) are required to carry 5 A across a 220 V line?',
          steps: [
            'Total required circuit resistance from Ohm’s Law: R_req = V / I = 220 / 5 = 44 Ω.',
            'For n identical resistors R = 176 Ω in Parallel: R_req = R / n.',
            'Substitute: 44 = 176 / n ⇒ n = 176 / 44 = 4 resistors!',
          ],
          a: 'R_req = V/I = 220/5 = 44 Ω. In parallel, R_req = 176/n ⇒ n = 4 resistors.',
        },
        formula: 'P = VI = I²R = V²/R   |   R_parallel(n equal) = R/n   |   1 Unit = 1 kWh = 3.6×10⁶ J',
      },
      {
        heading: '3. Joule’s Law of Heating, Alloys & Fuse Wire Numericals',
        body: [
          'Why Heater Cord stays Cool while Heating Element glows Red-Hot: Same Series Current I flows through both! Copper cord has ultra-low R (minimal H = I²Rt), whereas Nichrome coil has high R generating intense heat!',
          'Fuse Wire Safety Rating Trap: Always pick a fuse SLIGHTLY higher than operating current I = P/V (e.g., 2 kW oven on 220V draws 9.09 A ⇒ needs 10 A or 15 A fuse, NOT 5 A fuse which blows immediately!).',
        ],
        formula: 'Fuse I_rating > P/V   |   Nichrome Alloy: High Resistivity ρ + Zero Oxidation up to 800°C',
      },
    ],
  },

  'c10-phy-magnetism': {
    story:
      'Think of every flowing electron like a tiny invisible bar magnet walking down a copper wire — the faster/bigger the current crowd, the stronger the magnetic swirl wrapping concentric circles around the wire! Bend that wire into a coiled spring (SOLENOID) and all tiny swirls team up through the middle like a super-strong artificial bar magnet you can turn ON and OFF with a wall switch!',
    mnemonic:
      'FBI Left Hand = Motor Push Force (Thumb = Force, Fore = Field B, Center/Middle = Current I)! Clock Face Rule: "N" arms point Anti-Clockwise = North Pole; "S" arms curve Clockwise = South Pole!',
    flashcards: [
      { q: 'Hold wire in Right Hand thumb along current down North→South. Direction of B directly BELOW wire?', hint: 'Curl right fingers around wire from East/West!', a: 'Right-hand thumb pointing South curls fingers pointing WEST below the wire (and East above!).' },
      { q: 'Two ways to INCREASE magnetic field inside a Solenoid immediately:', hint: 'Think turns per unit length n, current I & metal core.', a: '1) Increase Current I, 2) Pack more Turns N/L, 3) Insert a Soft Iron core!' },
      { q: 'Why does Earth Wire (Green) prevent electric shock on metallic toasters/geysers?', hint: 'Think low-resistance bypass path straight into ground.', a: 'If Live wire leaks onto metal casing, Earth wire drops casing potential safely to 0V and blows the Fuse!' },
    ],
    mistakes: [
      { wrong: 'Using Steel instead of Soft Iron for an Electromagnet core', fix: 'Steel holds permanent magnetism after switch-off (Permanent Magnet); ONLY Soft Iron loses magnetism fast for Electromagnets!' },
      { wrong: 'Forgetting AC direction reversal count vs Frequency', fix: 'At 50 Hz AC (50 complete cycles/sec), current reverses direction TWICE per cycle ⇒ 100 reversals per second!' },
    ],
    practice: [
      { q: 'When a proton enters perpendicularly into a downward Magnetic Field towards East, magnetic force deflects it towards:', opts: ['North (Left-Hand Rule!)', 'South', 'No deflection'], a: 0 },
      { q: 'Overloading in domestic wiring happens mainly because:', opts: ['Neutral wire disconnects', 'Live & Neutral wires touch (Short Circuit) or too many appliances in 1 socket draw excess Current', 'Earth wire breaks'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Circular Loop, Solenoid Clock-Face Polarity & Force Magnitude',
        body: [
          'Circular Loop: Center field is straight & proportional to turns N (N loops multiply B by N times because every turn adds field in the same direction!).',
          'Solenoid Clock-Face Shortcut: Look straight into one end of coil — if current circles ANTI-CLOCKWISE, that end acts as NORTH pole; CLOCKWISE = SOUTH pole!',
          'Force on Moving Charge / Conductor: Maximum when angle θ between Current (I) and Field (B) is 90° (⊥); ZERO force when conductor sits Parallel (0°) or Anti-parallel (180°) to Field B!',
        ],
        solved: {
          q: 'An electric oven of 2 kW power rating operates in a domestic 220 V circuit having a 5 A current fuse. What result do you expect?',
          steps: [
            'Calculate normal current needed by oven: I = P / V = 2000 W / 220 V = 9.09 A.',
            'Compare with fuse wire rating: 9.09 A exceeds 5 A fuse limit!',
            'Heat H = I²Rt spikes rapidly in fuse wire, melting and breaking the circuit to protect wiring!',
          ],
          a: 'Current drawn I = 2000/220 = 9.09 A > 5 A limit ⇒ The 5 A fuse will OVERHEAT & MELT immediately, cutting off power safely!',
        },
        formula: 'B_center = μ₀NI / (2R)   |   F_max = BIL (at θ = 90°)   |   Color Code: Red=Live, Black=Neutral, Green=Earth',
      },
      {
        heading: '3. Alternating vs Direct Current + Domestic Short-Circuit Protection',
        body: [
          'DC (Battery) flows strictly one way; AC reverses every 1/100 s (50 Hz) and wins power transmission over long distances because Transformers step AC voltage up/down with tiny energy waste!',
          'Short Circuit happens when damaged insulation lets bare Live wire (220V) kiss Neutral wire (0V): R drops near 0 ⇒ current spikes to thousands of Amperes → Fuse / MCB trips open in milliseconds!',
        ],
        formula: 'P_loss = I²R (Lower I via high-V AC steps down line heat!) · Live = 220 V · Neutral = 0 V',
      },
    ],
  },

  'c10-chem-reactions': {
    labId: 'ph',
    story:
      'Think of a balanced chemical equation as an unbreakable Lego Trade Agreement: Atoms are LEGO bricks — you can break apart an old Lego castle (Reactants) and build a brand-new spaceship (Products), BUT NOT ONE SINGLE BRICK CAN VANISH OR MAGICALLY APPEAR (Conservation of Mass)! And Redox is just a friendly game of hot potato: whoever STEALS electrons/loses oxygen gets Reduced, becoming the bully "Oxidising Agent"!',
    mnemonic:
      'OIL RIG = Oxidation Is Loss (of e⁻ / +O), Reduction Is Gain (of e⁻ / +H)! Colour Cheat: FeSO₄ = Light GREEN → Fe₂O₃ = Brown; Pb(NO₃)₂ → Yellow PbO + Brown NO₂ Fumes!',
    flashcards: [
      { q: 'Why do white Silver Chloride (AgCl) crystals turn GREY sitting on a sunny windowsill?', hint: 'Light supplies energy to split the silver halide!', a: 'Photolytic Decomposition: 2AgCl(s) —sunlight→ 2Ag(grey metal) + Cl₂(g)↑.' },
      { q: 'Why must Magnesium ribbon be scrubbed cleanly with sandpaper before burning?', hint: 'Air reacts slowly with Mg forming an unburnable layer.', a: 'To remove dull protective basic Magnesium Oxide/Carbonate layer so Mg burns smoothly!' },
      { q: 'Green coating on old copper temples & Black coat on silver spoons are chemically:', hint: 'Check CO₂+moisture vs atmospheric H₂S!', a: 'Copper = Basic Copper Carbonate [CuCO₃·Cu(OH)₂]; Silver = Silver Sulphide [Ag₂S]!' },
    ],
    mistakes: [
      { wrong: 'Calling the product formed Oxidising Agent instead of the Reactant', fix: 'Oxidising Agent & Reducing Agent are ALWAYS chosen strictly from the LEFT-HAND Reactants side!' },
      { wrong: 'Writing Quicklime + Water slaking as Endothermic', fix: 'CaO + H₂O → Ca(OH)₂ releases HUGE hissing heat (Exothermic!); mixing NH₄Cl in water feels cold (Endothermic!).' },
    ],
    practice: [
      { q: 'Shiny brown element X turns black upon heating in air forming Y. Identify X and Y:', opts: ['Fe & Fe₂O₃', 'Cu (brown) & CuO (black)', 'Zn & ZnO'], a: 1 },
      { q: 'Electrolysis of Water collects Hydrogen and Oxygen gas in volume ratio H₂ : O₂ equal to:', opts: ['1 : 2', '2 : 1 (H₂ at Cathode −, O₂ at Anode +)', '1 : 1'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. All 3 Decomposition Types (Thermal, Electrolytic, Photolytic)',
        body: [
          'Thermal (Heat Δ): CaCO₃ —Δ→ CaO + CO₂ (Lime kiln!). Electrolytic (Electricity): 2H₂O —elec→ 2H₂(Cathode) + O₂(Anode) — always add 2 drops dil. H₂SO₄ so pure water conducts ions!',
          'Photolytic (Light hν): 2AgBr —sunlight→ 2Ag + Br₂ (used in classic Black & White Film photography!).',
          'Displacement Trap: Iron nail dipped in Blue CuSO₄ turns solution Pale GREEN (FeSO₄) and coats brown Cu on nail; Copper dipped in FeSO₄ shows ZERO reaction because Fe > Cu in reactivity!',
        ],
        solved: {
          q: '2 g of Ferrous Sulphate crystals heated strongly in dry boiling tube smell of burning sulphur and leave reddish-brown residue. Write balanced equation & name residue.',
          steps: [
            'Heating green FeSO₄·7H₂O first evaporates 7 water molecules turning crystals dirty white (anhydrous FeSO₄).',
            'Strong heating decomposes anhydrous FeSO₄ into Ferric Oxide (Reddish-Brown solid), Sulphur Dioxide & Sulphur Trioxide gases.',
            'Balance atoms carefully: 2 FeSO₄(s) —Δ→ Fe₂O₃(s) + SO₂(g)↑ + SO₃(g)↑.',
          ],
          a: '2FeSO₄(s) —Δ→ Fe₂O₃(s) + SO₂↑ + SO₃↑. Reddish-brown residue is Ferric Oxide (Fe₂O₃); burning sulphur smell is SO₂/SO₃!',
        },
        formula: '2Cu + O₂ —Δ→ 2CuO(Black)   |   CuO(Black) + H₂ —Δ→ Cu(Brown) + H₂O',
      },
      {
        heading: '3. Oxidation Effects, MnO₂ + HCl Redox & Galvanisation',
        body: [
          'Board Tricky Redox Equation: MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂↑! Here HCl loses H (Oxidised → Cl₂, Reducing Agent); MnO₂ loses O (Reduced → MnCl₂, Oxidising Agent)!',
          'Corrosion Protection: Coating Zinc over Iron (Galvanisation) protects iron EVEN IF scratched because more-reactive Zn oxidises sacrificially first!',
          'Rancidity Prevention: Keep oil snacks in airtight dark jars, refrigerate, add BHA/BHT antioxidants, or flush Chips packets with inert N₂ gas!',
        ],
        formula: 'MnO₂ (Ox. Agent) + 4HCl (Red. Agent) → MnCl₂ + 2H₂O + Cl₂↑',
      },
    ],
  },

  'c10-chem-acids': {
    labId: 'ph',
    story:
      'Think of pH (0 to 14) like a tiny "H⁺ Proton Crowd Meter"! Strong Acids (HCl, H₂SO₄) dissolve in water and IMMEDIATELY unleash 100% of their H⁺ ions into a wild crowded concert (pH = 1). Weak acids (Vinegar) hold back shyly leaving few free H⁺ ions (pH = 3.5). Pure Water sits calm at neutral pH 7. And Baking Soda vs Washing Soda differ ONLY by a little H₂O + heat!',
    mnemonic:
      'Acid = Blue → Red ("A-B-R" / B-R-A: Base turns Red → Blue!). Chlor-Alkali Gases: "Anode Gets Chlorine (A-C / Negative-looking Cl⁻ goes +Anode), Cathode Collects Hydrogen!"',
    flashcards: [
      { q: 'Why does Dry HCl gas NOT change the colour of dry blue litmus paper?', hint: 'H⁺ ions need water to separate cleanly as H₃O⁺!', a: 'Acids release H⁺/H₃O⁺ ions ONLY in presence of water — zero H⁺ ions exist in dry HCl gas!' },
      { q: 'Why does Milkman add a pinch of Baking Soda to fresh milk in summer?', hint: 'Think neutralizing future lactic acid!', a: 'Shifts milk slightly alkaline (~pH 7.5–8) delaying Curd souring (lactic acid takes longer to drop pH)!' },
      { q: 'Chemical formula & difference between Washing Soda and Sodium Carbonate?', hint: 'Count Water of Crystallisation molecules!', a: 'Washing Soda has 10 molecules Water of Crystallisation: Na₂CO₃·10H₂O; Soda Ash is anhydrous Na₂CO₃!' },
    ],
    mistakes: [
      { wrong: 'Writing Plaster of Paris formula with full 2 H₂O molecules', fix: 'Gypsum = CaSO₄·2H₂O; PoP = CaSO₄·½H₂O (hemihydrate — 2 CaSO₄ units share 1 H₂O molecule!).' },
      { wrong: 'Stating non-acidic Glucose (C₆H₁₂O₆) & Alcohol conduct electricity like HCl', fix: 'Glucose/Alcohol have Hydrogen atoms, yet DON’T ionise into H⁺ in water → bulb DOES NOT glow!' },
    ],
    practice: [
      { q: 'Solution X turns Methyl Orange yellow and Phenolphthalein bright PINK. Likely pH of X is:', opts: ['3', '7', '11 (Alkaline Base!)'], a: 2 },
      { q: 'Compound used for making crispy pakoras, antacid relief & Soda-Acid fire extinguisher:', opts: ['CaOCl₂', 'NaHCO₃ (Sodium Hydrogencarbonate)', 'Na₂CO₃·10H₂O'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. All 5 Board Salts Preparation Equations & Uses Table',
        body: [
          '1) Chlor-Alkali Process: 2NaCl(aq) + 2H₂O(l) —elec→ 2NaOH(aq) + Cl₂(Anode) + H₂(Cathode). Uses: H₂ for ammonia/margarine, Cl₂ for PVC/disinfectant, NaOH for soap/paper!',
          '2) Bleaching Powder (CaOCl₂): Ca(OH)₂(dry slaked lime) + Cl₂ → CaOCl₂ + H₂O (Bleaches cotton/wood pulp + sterilises drinking water!).',
          '3) Baking Soda (NaHCO₃): NaCl + H₂O + CO₂ + NH₃ → NH₄Cl + NaHCO₃! Heating during baking releases CO₂ making cakes soft/spongy (Baking Powder = NaHCO₃ + edible Tartaric Acid to cancel bitter Na₂CO₃ taste!).',
          '4) Washing Soda (Na₂CO₃·10H₂O): Recrystallising Soda Ash in water removes permanent hardness of water!',
        ],
        solved: {
          q: 'Blue Copper Sulphate crystals heated in a dry test tube turn white, and regain blue colour upon adding 2 drops of water. Explain with equation.',
          steps: [
            'Hydrated blue Copper Sulphate is CuSO₄·5H₂O (5 Water of Crystallisation molecules give crystal symmetry & blue colour!).',
            'Heating drives off 5 H₂O yielding dirty-white anhydrous CuSO₄(s).',
            'Adding water re-hydrates CuSO₄ + 5H₂O → CuSO₄·5H₂O restoring vivid blue crystal colour!',
          ],
          a: 'CuSO₄·5H₂O(Blue) —Δ→ CuSO₄(White) + 5H₂O. Adding water restores hydrated crystal blue colour cleanly!',
        },
        formula: 'pH = 7 (Neutral) · Acidic < 7 · Basic > 7   |   PoP + 1½H₂O → CaSO₄·2H₂O (Gypsum Set)',
      },
      {
        heading: '3. Acids with Carbonates, Metals & Plaster of Paris Care',
        body: [
          'Metal + Acid → Salt + H₂↑ (Zn + 2HCl → ZnCl₂ + H₂↑). Amphoteric Zn/Al + NaOH → Na₂ZnO₂ (Sodium Zincate) + H₂↑!',
          'Why store Plaster of Paris strictly in moisture-proof airtight containers? Moisture reacts slowly with PoP setting it permanently into a useless solid Gypsum rock mass!',
        ],
        formula: 'Ca(OH)₂ + CO₂ → CaCO₃↓(Milky) + H₂O   |   + excess CO₂ → Ca(HCO₃)₂(Clear Soluble)',
      },
    ],
  },

  'c10-chem-metals': {
    story:
      'Think of the Metal Reactivity Series like a celebrity VIP Line: Potassium & Sodium (K, Na) are so hyperactive they burst into flame touching cold water! Iron & Zinc sit patiently in the middle (Carbon cooks them out of rocks cleanly). Gold & Platinum stand totally aloof at the bottom — even strong boiling acids shrug off them until Aqua Regia (the secret 3:1 HCl + HNO₃ tag-team) steps in!',
    mnemonic:
      'Please Stop Calling Me A Careless Zebra Instead Try Learning How Copper Saves Gold (K > Na > Ca > Mg > Al > C > Zn > Fe > Pb > H > Cu > Ag > Au)! And "3 Parts HCl + 1 Part HNO₃ = Kingly Aqua Regia!"',
    flashcards: [
      { q: 'Why do Sodium/Potassium metals sit submerged inside Kerosene Oil bottles?', hint: 'Air + ambient moisture cause explosive ignition!', a: 'So reactive they ignite vigorously with O₂ and cold water; kerosene seals air/moisture completely out!' },
      { q: 'Name one liquid Metal and one lustrous liquid Non-Metal at room temp:', hint: 'Thermometer metal vs antiseptic dark red halogen.', a: 'Mercury (Hg) is a liquid Metal; Bromine (Br₂) is a liquid Non-Metal! (Iodine is lustrous solid Non-Metal!).' },
      { q: 'What is Anode Mud during Electrolytic Refining of Copper?', hint: 'Inert precious metals drop below impure Anode.', a: 'Valuable unreactive Gold, Silver & Platinum impurities settling quietly beneath Anode (+).' },
    ],
    mistakes: [
      { wrong: 'Using Carbon coke to reduce Al₂O₃ or NaCl', fix: 'Metals above Carbon (K, Na, Ca, Mg, Al) bind Oxygen tighter than Carbon does → MUST use Electrolysis of molten salts!' },
      { wrong: 'Reversing Roasting vs Calcination conditions', fix: 'Sulphide (HgS, ZnS) = ROASTING in Excess Air; Carbonate (ZnCO₃, CaCO₃) = CALCINATION in Limited Air!' },
    ],
    practice: [
      { q: 'Metal X floats on cold water after catching fire, Metal Y floats releasing bubbles slowly with hot water, Metal Z resists even steam. (X, Y, Z) are:', opts: ['Na, Mg, Cu', 'Ca, Fe, Au', 'K, Zn, Pb'], a: 0 },
      { q: 'Electron-dot structure of MgO transfers:', opts: ['1 electron', '2 electrons cleanly from Mg(2,8,2) → O(2,6)', 'Shares 2 pairs'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Complete Roasting, Calcination & Cinnabar (HgS) Extraction Steps',
        body: [
          'Low Reactivity (Mercury from Cinnabar HgS): Just Roast in air! 2HgS + 3O₂ —Δ→ 2HgO + 2SO₂, then heat alone: 2HgO —Δ→ 2Hg(liquid) + O₂↑! Copper from Cu₂S self-reduces: 2Cu₂O + Cu₂S → 6Cu + SO₂↑!',
          'Medium Reactivity (Zinc): Always convert Sulphide/Carbonate to OXIDE first (oxides reduce MUCH easier than sulphides/carbonates!), then reduce ZnO + C → Zn + CO↑!',
          'High Reactivity (Sodium NaCl): Molten NaCl (NOT aqueous! Aqueous makes H₂ & NaOH!) gives Na metal at Cathode (−) & Cl₂↑ at Anode (+).',
        ],
        solved: {
          q: 'Show Electron-Dot formation of MgCl₂ AND list 3 properties of Ionic Compounds.',
          steps: [
            'Magnesium (Z=12: 2,8,2) has 2 excess valence electrons; two Chlorine atoms (Z=17: 2,8,7) each need 1 e⁻ to complete octet.',
            'Mg transfers 1 e⁻ to each Cl atom forming [Mg]²⁺ and two [:Cl:]⁻ ions held by fierce electrostatic attraction.',
            'Properties: 1) Crystalline hard solids with HIGH MP/BP; 2) Soluble in polar water, insoluble in petrol/kerosene; 3) Conduct electricity ONLY molten or aqueous (not solid!).',
          ],
          a: 'Mg → Mg²⁺ + 2e⁻; 2Cl + 2e⁻ → 2Cl⁻ forming [Mg²⁺](Cl⁻)₂. High MP, water-soluble, molten/aqueous conductors!',
        },
        formula: 'Cu₂S + O₂ → Cu + SO₂ (Auto-Reduction)   |   Fe₂O₃ + 2Al → 2Fe(molten) + Al₂O₃ (Thermite)',
      },
      {
        heading: '3. Alloys Comparison & Non-Metal Exceptions Checklist',
        body: [
          'Board Alloy Cheat: Brass (Cu + Zn), Bronze (Cu + Sn), Solder (Pb + Sn — ultra low MP joins electrical wires cleanly!), Amalgam (any alloy containing Mercury Hg!), Stainless Steel (Fe + Ni + Cr — never rusts!).',
          'Pure 24-Carat Gold is too soft for rings → Indian 22-Carat jewellery mixes 22 parts Gold + 2 parts Cu or Ag for hardness!',
        ],
        formula: 'Brass = Cu+Zn   |   Bronze = Cu+Sn   |   Solder = Pb+Sn (Low Melting Point)',
      },
    ],
  },

  'c10-chem-carbon': {
    labId: 'organic',
    story:
      'Think of Carbon like the ultimate social Lego brick with 4 hands: neither willing to give away 4 bricks (huge ionisation fee!) nor able to hold 4 extra bricks (6 protons drowning in 10 electrons!). So Carbon makes COVALENT handshakes sharing electrons cleanly. Add an −OH group = Alcohol (party/solvent); switch end to −COOH = Acid (sour Vinegar); marry Acid + Alcohol with H₂SO₄ = fruity-smelling Ester (perfumes)!',
    mnemonic:
      'Ester = Sweet Fruit Perfume (Acid + Alcohol)! Saponification = Ester + NaOH → Soap! Hard Water + Soap = Useless Curdy Scum; Detergents stay fearless even in hard water!',
    flashcards: [
      { q: 'Why does Ethanoic Acid solidify into ice-like crystals in winter (290 K)?', hint: 'Think its nickname "Glacial".', a: 'High melting point 290 K (17°C) causes pure Ethanoic Acid to freeze on cold winter mornings → Glacial Acetic Acid!' },
      { q: 'Test to prove Saturated Butter vs Unsaturated Cooking Oil in 5 seconds:', hint: 'Bromine water colour change!', a: 'Unsaturated Oil (C=C) DECOLOURISES reddish-brown Bromine water; Saturated Butter/Ghee keeps it brown!' },
      { q: 'How many Structural Isomers does Pentane (C₅H₁₂) have? Name all 3!', hint: 'Straight chain, 1 branch, 2 branches on center!', a: '3 Isomers: n-Pentane, Isopentane (2-methylbutane) & Neopentane (2,2-dimethylpropane)!' },
    ],
    mistakes: [
      { wrong: 'Claiming Methane + Chlorine addition gives Chloromethane', fix: 'Alkane (single bond) reacts ONLY via SUBSTITUTION (Cl₂ + Sunlight) replacing H; Addition (H₂/Ni) needs C=C or C≡C!' },
      { wrong: 'Writing wrong Micelle orientation in Soap cleaning diagram', fix: 'Hydrophobic TAIL goes INSIDE oil/dirt droplet; negatively charged Hydrophilic HEAD (−COO⁻) faces OUTSIDE into water!' },
    ],
    practice: [
      { q: 'Total covalent bonds present in Propene (C₃H₆) and Ethane (C₂H₆) respectively:', opts: ['9 bonds, 7 bonds', '8 bonds, 6 bonds', '6 bonds, 7 bonds'], a: 0 },
      { q: 'Warming Ester CH₃COOC₂H₅ with NaOH base yields Sodium Ethanoate plus:', opts: ['Ethanoic Acid', 'Ethanol (C₂H₅OH)', 'Ethene gas'], a: 1 },
    ],
    extraPages: [],
  },

  'c10-math-numpoly': {
    story:
      'Think of Every Integer like a secret lock whose ONLY keys are Prime Numbers (2, 3, 5, 7, 11...): Fundamental Theorem of Arithmetic guarantees every number has ONE unique Prime Fingerprint! Even 6ⁿ = (2 × 3)ⁿ can NEVER wear a trailing "0" because a trailing zero demands a "2 × 5" pair and prime 5 is missing from 6’s DNA!',
    mnemonic:
      'HCF = Lowest power of COMMON primes; LCM = HIGHEST power of ALL primes! HCF(a,b) × LCM(a,b) = a × b works strictly for TWO numbers (NOT 3)!',
    flashcards: [
      { q: 'Why does 12ⁿ NEVER end with digit 0 for any natural number n?', hint: 'Check prime factors of 12 vs 10.', a: '12ⁿ = (2² × 3)ⁿ lacks prime factor 5, which is mandatory along with 2 to end in 0!' },
      { q: 'If α, β are zeroes of x² − 5x + k with α − β = 1, find k quickly:', hint: 'Square (α + β)² − (α − β)² = 4αβ!', a: 'α+β = 5 ⇒ 5² − 1² = 4k ⇒ 24 = 4k ⇒ k = 6!' },
      { q: 'Given √5 is irrational, why is 3 + 2√5 irrational?', hint: 'Put √5 alone on LHS via contradiction!', a: 'If 3 + 2√5 = a/b (rational), then √5 = (a − 3b)/(2b) becomes rational — contradiction!' },
    ],
    mistakes: [
      { wrong: 'Applying HCF × LCM = a × b × c on THREE numbers numericals', fix: 'a × b = HCF × LCM holds ONLY for TWO numbers! Compute 3-number LCM & HCF straight from Prime Powers!' },
      { wrong: 'Forgetting to write 1/(k) scaling or wrong sign on α + β = +b/a', fix: 'Sum of zeroes α + β is NEGATIVE (−b/a) while Product αβ is POSITIVE (c/a)!' },
    ],
    practice: [
      { q: 'Quadratic polynomial whose zeroes are 3 + √2 and 3 − √2:', opts: ['x² − 6x + 7', 'x² + 6x + 7', 'x² − 6x − 7'], a: 0 },
      { q: 'LCM of smallest prime number and smallest composite number is:', opts: ['2', '4 (LCM of 2 and 4)', '8'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Contradiction Irrationality 3-Mark Proof Template (Stepwise Key)',
        body: [
          'Board Exact Script for √2 or √3 or √5: (1) Assume √p = a/b in lowest coprime terms (HCF(a,b)=1, b ≠ 0). (2) Square both sides ⇒ pb² = a² ⇒ p divides a² ⇒ p divides a (Theorem 1.2!).',
          '(3) Put a = pc ⇒ pb² = p²c² ⇒ b² = pc² ⇒ p divides b as well! (4) Thus p divides BOTH a & b, contradicting coprime assumption ⇒ √p is Irrational QED!',
          'Composite Proof Trick: Factor out the trailing term! E.g. 7×11×13 + 13 = 13(7×11 + 1) = 13 × 78 → has factors besides 1 & itself ⇒ Composite!',
        ],
        solved: {
          q: 'If α and β are zeroes of 2x² − 5x + 7, find a quadratic polynomial whose zeroes are (2α + 3β) and (3α + 2β).',
          steps: [
            'From 2x² − 5x + 7: Sum S₀ = α + β = 5/2; Product P₀ = αβ = 7/2.',
            'New Sum S = (2α + 3β) + (3α + 2β) = 5(α + β) = 5(5/2) = 25/2.',
            'New Product P = (2α + 3β)(3α + 2β) = 6(α²+β²) + 13αβ = 6[(α+β)²−2αβ] + 13αβ = 6(α+β)² + αβ = 6(25/4) + 7/2 = 82/2 = 41.',
            'Required Polynomial: k(x² − 25/2 x + 41) ⇒ take k = 2 ⇒ 2x² − 25x + 82!',
          ],
          a: 'S = 25/2, P = 41 ⇒ Polynomial is 2x² − 25x + 82!',
        },
        formula: 'α² + β² = (α+β)² − 2αβ   |   1/α + 1/β = (α+β)/αβ   |   HCF × LCM = a × b (2 numbers)',
      },
      {
        heading: '3. Symmetric Zero Identities + HCF Word Problem Clues',
        body: [
          'Word Problem Trigger Words: "Maximum size bar / largest container / divide into equal rows" = HCF! "Bells toll together again / circular track meet back at start" = LCM!',
          'Remainder Trap: Largest number dividing a, b leaving remainders r₁, r₂ = HCF(a − r₁, b − r₂)!',
        ],
        formula: 'Max Group = HCF(a−r₁, b−r₂)   |   Circular Track Meet Again = LCM(t₁, t₂, t₃)',
      },
    ],
  },

  'c10-math-eqns': {
    story:
      'Think of two Linear Equations as two straight train tracks drawn across Himachal: if slopes differ (a₁/a₂ ≠ b₁/b₂), they crash cleanly at ONE station (Unique Solution!). If slopes match yet stations differ (a₁/a₂ = b₁/b₂ ≠ c₁/c₂), they run Parallel forever (Zero solutions!). If all ratios match, both rails sit glued together (Infinite Overlap)!',
    mnemonic:
      'Boat Speed Rule: DOWNSTREAM = Go DOWN with the Push = (x + y)! UPSTREAM = Fight UP against the Stream = (x − y)! Note: Stream speed y MUST ALWAYS be smaller than boat speed x!',
    flashcards: [
      { q: 'Condition for Quadratic ax² + bx + c = 0 to have REAL roots (equal OR distinct):', hint: 'Notice "real" includes D = 0 AND D > 0!', a: 'D = b² − 4ac ≥ 0! (Only "real & DISTINCT" strictly means D > 0).' },
      { q: 'Quick solve symmetric pair: 49x + 51y = 499; 51x + 49y = 501!', hint: 'Add equations first, then Subtract equations!', a: 'Add ⇒ 100(x+y)=1000 ⇒ x+y=10. Subtract ⇒ 2(y−x)=2 ⇒ y−x=1 ⇒ x=4.5, y=5.5 in 10 seconds!' },
      { q: 'For Train word problem with speed reduction: T_slow − T_fast = ΔT puts:', hint: 'Slower speed takes BIGGER time so it goes FIRST!', a: 'D/(u−s) − D/u = Extra Hours! Always put smaller denominator FIRST!' },
    ],
    mistakes: [
      { wrong: 'Forgetting to move c₁, c₂ to SAME side before checking a₁/a₂, b₁/b₂, c₁/c₂', fix: 'Write BOTH equations strictly in standard ax + by + c = 0 form (or BOTH = c) before comparing ratios!' },
      { wrong: 'Accepting k = 0 when D = 0 gives k(k − 6) = 0 in kx² − 2kx + 6 = 0', fix: 'A quadratic equation MUST satisfy a ≠ 0 — always reject k = 0 if it wipes out x²!' },
    ],
    practice: [
      { q: 'Lines x = 3 and y = −5 intersect perpendicularly at:', opts: ['(−5, 3)', '(3, −5)', 'Never intersect'], a: 1 },
      { q: 'If one root of 3x² − kx + 8 = 0 is 2, find k quickly:', opts: ['10', '−10', '7'], a: 0 },
    ],
    extraPages: [
      {
        heading: '2. Downstream-Upstream Boat & Faster/Slower Tap 5-Mark Templates',
        body: [
          'Two Pipes Filling Tank together in T hours: 1/t₁ + 1/t₂ = 1/T! Remember larger diameter tap takes t₁ = x hours, smaller narrow tap takes t₂ = (x + d) hours!',
          '2-Digit Number Reversal: Original Number = 10x + y; Reversed = 10y + x! Never write xy as x·y!',
          'Fraction Change: Always let Fraction = x/y cleanly — adjust numerator & denominator individually.',
        ],
        solved: {
          q: '5-MARK BOARD WORD PROBLEM: A motor boat whose speed in still water is 18 km/h takes 1 hour MORE to go 24 km upstream than to return downstream to the same spot. Find stream speed.',
          steps: [
            'Let stream speed = y km/h (0 < y < 18). Upstream speed = (18 − y), Downstream = (18 + y).',
            'Time upstream exceeds Time downstream by 1 hr: 24/(18 − y) − 24/(18 + y) = 1.',
            'Take 24 common: 24[(18 + y − 18 + y)/(324 − y²)] = 1 ⇒ 48y = 324 − y² ⇒ y² + 48y − 324 = 0.',
            'Split middle term: (y + 54)(y − 6) = 0 ⇒ y = 6 km/h (reject −54 since speed > 0)!',
          ],
          a: '24/(18−y) − 24/(18+y) = 1 ⇒ y² + 48y − 324 = 0 ⇒ Stream speed y = 6 km/h!',
        },
        formula: 'T_up − T_down = Δt   |   Work Rate: 1/x + 1/(x+d) = 1/T_total   |   Roots α = −b/2a (when D=0)',
      },
      {
        heading: '3. Age, Fraction & Graphical Shading Vertices Strategy',
        body: [
          'Graphical 5-Mark Exam Strategy: Find ≥ 3 clean integer coordinates (like multiples of 5/2) per line, plot arrows cleanly, label BOTH equations right along the lines, and Shade + Write ALL 3 Triangle Vertices explicitly if asked "shade region with X-axis / Y-axis"!',
        ],
        formula: 'Parallel Pair (Inconsistent): a₁/a₂ = b₁/b₂ ≠ c₁/c₂ ⇒ Zero Intersections',
      },
    ],
  },

  'c10-math-geom': {
    story:
      'BPT (Thales Theorem) is literally the Zoom Lens rule: draw a horizontal cut DE parallel to triangle base BC, and the little top cap ΔADE becomes a perfect mini photocopy of the whole ΔABC — so left side cuts AD/DB match right side cuts AE/EC identically! For Circles, think of a wheel rolling on a straight highway: the flat road (Tangent) kisses the tire ONLY at 1 single bottom point right perpendicular (90°) to the spoke (Radius)!',
    mnemonic:
      'Opposite Quadrilateral Tangents Rule: Circumscribed Quad ABCD ALWAYS satisfies AB + CD = BC + AD! And Center Angle ∠AOB + External Tangent Angle ∠APB = ALWAYS 180° (Supplementary)!',
    flashcards: [
      { q: 'Which Triangle Similarity Criterion works instantly with BPT DE ∥ BC?', hint: 'Corresponding angles equal!', a: 'AA Similarity (∠ADE = ∠B and ∠AED = ∠C) ⇒ ΔADE ~ ΔABC ⇒ AD/AB = AE/AC = DE/BC!' },
      { q: 'Centriod of triangle with vertices (x₁,y₁), (x₂,y₂), (x₃,y₃):', hint: 'Simply average all three coordinates!', a: 'G = [(x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3]!' },
      { q: 'Ratio of Areas vs Ratio of Sides rule for similar triangles? Check current syllabus!', hint: 'Careful: Perimeters/Medians scale directly k:1!', a: 'Ratios of Perimeters, Altitudes, Medians, Angle Bisectors ALL equal Corresponding Side ratio s₁ : s₂ directly!' },
    ],
    mistakes: [
      { wrong: 'Using AD/DB = DE/BC instead of AD/AB = DE/BC!', fix: 'CAREFUL! Left cut/Right cut AD/DB = AE/EC, BUT the parallel horizontal base DE/BC compares AD to the FULL side AB (NOT bottom chunk DB)!' },
      { wrong: 'Writing Collinear check wrong in Coordinate Geometry', fix: 'Collinear A, B, C check via Distance: AB + BC = AC (OR slopes match cleanly!).' },
    ],
    practice: [
      { q: 'In ΔABC, DE ∥ BC with AD = 3, DB = 6, AE = 2. Find AC (full right side!):', opts: ['4 cm', '6 cm (AE+EC = 2+4!)', '8 cm'], a: 1 },
      { q: 'Length of tangent drawn from point Q at distance 25 cm from circle centre if radius is 7 cm:', opts: ['24 cm (7-24-25 Triplet!)', '18 cm', '26 cm'], a: 0 },
    ],
    extraPages: [
      {
        heading: '2. Complete BPT (Thales) 5-Mark Board Theorem & Two-Tangent Proofs',
        body: [
          'BPT 5-Mark Proof Flow: Draw ΔABC with DE ∥ BC. Join BE & CD; drop DM ⊥ AC & EN ⊥ AB. (1) ar(ΔADE)/ar(ΔBDE) = AD/DB (same height EN!). (2) ar(ΔADE)/ar(ΔCDE) = AE/EC (same height DM!). (3) ΔBDE & ΔCDE lie on same base DE between parallels DE ∥ BC ⇒ equal areas ⇒ AD/DB = AE/EC QED!',
          'Theorem 10.2 (Equal Tangents PA = PB): Join OP; compare ΔOAP & ΔOBP: ∠OAP = ∠OBP = 90°, OP common hypotenuse, OA = OB radii ⇒ RHS Congruence ⇒ PA = PB!',
        ],
        solved: {
          q: 'Prove that a parallelogram circumscribing a circle is always a RHOMBUS (4-Mark Board Guarantee!).',
          steps: [
            'Let Parallelogram ABCD touch circle at P (on AB), Q (BC), R (CD), S (DA).',
            'By Theorem 10.2 (equal tangents from same external vertex): AP = AS, BP = BQ, CR = CQ, DR = DS.',
            'Add all 4 equations: (AP+BP) + (CR+DR) = (AS+DS) + (BQ+CQ) ⇒ AB + CD = AD + BC.',
            'Since ABCD is a parallelogram, AB = CD and BC = AD ⇒ 2AB = 2BC ⇒ AB = BC ⇒ All 4 sides equal ⇒ Rhombus!',
          ],
          a: 'Sum opposite sides via equal external tangents: AB + CD = AD + BC ⇒ 2AB = 2BC ⇒ All sides equal (Rhombus)!',
        },
        formula: 'Midpoint: [(x₁+x₂)/2, (y₁+y₂)/2]   |   ∠AOB + ∠APB = 180°   |   7-24-25 Right Tangent Triplet!',
      },
      {
        heading: '3. Parallelogram 4th Vertex + Equidistant Coordinate Formula',
        body: [
          'Golden 3-Second Coordinate Shortcut for Parallelogram ABCD: Opposite vertices share the EXACT same Midpoint! So x_A + x_C = x_B + x_D and y_A + y_C = y_B + y_D!',
          'Point P on X-axis is ALWAYS (x, 0); on Y-axis is ALWAYS (0, y)! Ratio divided by X-axis uses y = 0 in section formula!',
        ],
        formula: 'Diagonals Bisect ⇒ A + C = B + D   |   Points in Quadrants: (+,+), (−,+), (−,−), (+,−)',
      },
    ],
  },

  'c10-math-trigap': {
    labId: 'trig',
    story:
      'As Surinder Sir proves in our Trig trick: EVERY Right Triangle problem hides one famous Pythagorean Team like (3,4,5), (5,12,13), or (7,24,25)! First stand at the corner Angle they ask (like ∠A), look straight across the room = Perpendicular (P), the floor beneath your feet = Base (B), and longest slant wall = Hypotenuse (H). Once P, B, H are locked, ALL six ratios tumble out automatically!',
    mnemonic:
      'Pandit Badri Prasad / Har Har Bole ("P/H = sin, B/H = cos, P/B = tan")! Hand Finger Trig Trick: √(Fingers Below)/2 = sin θ for 0°, 30°, 45°, 60°, 90°! Classic Triplets: 3-4-5 · 5-12-13 · 7-24-25 · 8-15-17!',
    flashcards: [
      { q: 'In ΔABC right-angled at B with AB = 24, BC = 7, AC = 25, what is cos C vs cos A?', hint: 'Stand at ∠C vs ∠A — P & B swap sides!', a: 'At ∠A: B=24, P=7 ⇒ cos A = 24/25. Stand at ∠C: Base shifts to BC=7! So cos C = 7/25!' },
      { q: 'Fast Identity Trick: If sec θ + tan θ = 5, find sec θ − tan θ in 2 seconds!', hint: 'Use sec²θ − tan²θ = 1!', a: '(secθ + tanθ)(secθ − tanθ) = 1 ⇒ secθ − tanθ = 1/5!' },
      { q: 'Area of Circular Sector vs Minute Hand sweep angle per minute:', hint: 'Clock sweeps 360° in 60 minutes!', a: '1 Minute sweep = 360°/60 = 6°! Area of Sector = (θ/360°)×πr²!' },
    ],
    mistakes: [
      { wrong: 'Assuming Perpendicular P is always the vertical side even when finding sin C!', fix: 'Perpendicular P is STRICTLY the side OPPOSITE the active angle! When switching ∠A → ∠C, P and B swap cleanly!' },
      { wrong: 'Forgetting to double count hidden inner faces in Combined Solid Surface Area', fix: 'When hemisphere sits flush atop cube/cylinder, expose ONLY outer curved surface (CSA) + outer top − hidden base circle!' },
    ],
    practice: [
      { q: 'If 15 cot A = 8, then sin A equals (spot the 8-15-17 triplet!):', opts: ['8/17', '15/17', '8/15'], a: 1 },
      { q: 'Evaluate: 9 sec²A − 9 tan²A cleanly:', opts: ['1', '9', '0'], a: 1 },
    ],
    extraPages: [
      {
        heading: '3. Capsule / Toy / Gulab Jamun Mensuration + Card/Dice Probability Key',
        body: [
          'Medicine Capsule = Cylinder + 2 Hemispheres (Notice: Two Hemispheres = 1 FULL Sphere of same radius!). Total Length L = h_cyl + 2r ⇒ Cylinder h = L − 2r!',
          'Ice-Cream Cone / Solid Cavity: If a cone is SCOOPED OUT of a cylinder, Volume SUBTRACTS (V_cyl − V_cone), EXCEPT Surface Area ADDS the new inner hollow cone wall (+ πrl)!',
          'Probability Cards Cheat (52 Deck): 4 Suits (Hearts ♥ Red, Diamonds ♦ Red, Spades ♠ Black, Clubs ♣ Black) × 13 cards each. Total Face Cards (J, Q, K) = 12 (6 Red, 6 Black)!',
        ],
        solved: {
          q: 'A solid toy consists of a cone (radius 3.5 cm) mounted atop a hemisphere of equal radius. Total toy height is 15.5 cm. Find Total Surface Area.',
          steps: [
            'Radius r = 3.5 cm = 7/2 cm. Hemisphere height = r = 3.5 cm.',
            'Cone vertical height h = 15.5 − 3.5 = 12 cm. Slant height l = √(r² + h²) = √(3.5² + 12²) = √(12.25 + 144) = √156.25 = 12.5 cm!',
            'TSA of Toy = CSA_cone + CSA_hemi = πrl + 2πr² = πr(l + 2r) = (22/7)(3.5)(12.5 + 7) = 11 × 19.5 = 214.5 cm²!',
          ],
          a: 'h_cone = 12 cm ⇒ l = 12.5 cm ⇒ TSA = πr(l + 2r) = 11 × 19.5 = 214.5 cm²!',
        },
        formula: 'sin²θ + cos²θ = 1   |   l = √(r²+h²)   |   Sector A = (θ/360)πr²   |   P(Ace) = 4/52 = 1/13',
      },
    ],
  },

  'c10-bio-life': {
    story:
      'Think of Human Heart like a super-clean 2-Story Duplex Office: Right Wing (Right Atrium + Right Ventricle) ONLY handles tired blue (deoxygenated) workers returning from body and ships them upstairs to the Lungs for fresh Oxygen coffee. Left Wing (Left Atrium + Left Ventricle) welcomes energized oxygen blood via Pulmonary Vein and pumps it with thick muscular walls out the Aorta highway to every toe!',
    mnemonic:
      'LIVER = Largest Gland, Makes BILE (Alkaline, No Enzymes, Emulsifies Fats)! Heart Oxygen Shortcut: "RIGHT Side = Deoxygenated (CO₂) · LEFT Side = Oxygenated (O₂)!" Exception: Pulmonary ARTERY carries CO₂; Pulmonary VEIN carries O₂!',
    flashcards: [
      { q: 'Why do Herbivores (deer/cow) have a MUCH LONGER small intestine than Tigers?', hint: 'Plant cell walls contain tough Cellulose!', a: 'Digesting tough plant Cellulose takes far longer than digesting soft meat protein!' },
      { q: 'Where does Complete Digestion & Absorption of Carbohydrates, Proteins & Fats finish?', hint: 'Long coiled tube lined with finger-like Villi.', a: 'Small Intestine! (Villi increase absorptive surface area massively with blood capillaries!).' },
      { q: 'Why do Alveoli look like tiny balloon grapes and keep a Residual Volume of air?', hint: 'Prevents lung collapse & gives extra O₂-CO₂ swap time!', a: 'Thin single-cell walls maximise diffusion area, while Residual Volume keeps O₂ absorption continuous between breaths!' },
    ],
    mistakes: [
      { wrong: 'Writing that Bile Juice contains fat-digesting enzymes', fix: 'Bile has ZERO digestive enzymes — its salts merely EMULSIFY large fat globules into tiny droplets for Pancreatic Lipase!' },
      { wrong: 'Drawing Xylem bidirectional or Phloem passive', fix: 'Xylem transports Water/Minerals ONLY UPWARD (Transpiration pull); Phloem translocates Food BIDIRECTIONALLY (up + down) spending ATP!' },
    ],
    practice: [
      { q: 'Breakdown of Pyruvate inside Muscle cells during sudden sprinting lack of oxygen builds:', opts: ['Ethanol + CO₂', 'Lactic Acid (3-Carbon) → Cramps!', 'Oxalic Acid'], a: 1 },
      { q: 'Sphygmomanometer measures Normal Human Systolic/Diastolic Blood Pressure as:', opts: ['80 / 120 mmHg', '120 / 80 mmHg', '140 / 90 mmHg'], a: 1 },
    ],
    extraPages: [
      {
        heading: '3. Photosynthesis Stomata Steps + Emphysema / Dental Caries',
        body: [
          'Three Photosynthesis Events: (1) Chlorophyll absorbs sunlight photon energy; (2) Light splits water (Photolysis) releasing O₂ + Hydrogen + ATP chemical energy; (3) Dark Step reduces CO₂ straight into Carbohydrate Glucose! (Desert plants absorb CO₂ at night & store intermediate acid until morning light!)',
          'Double Circulation Advantage in Birds/Mammals: Keeping oxygenated & deoxygenated blood cleanly apart fuels constant body temperature (Warm-blooded high metabolic energy)! Reptiles/Amphibians tolerate 3-chamber mixing; Fish have 2-chamber Single Circulation (Heart → Gills → Body)!',
          'Dialysis Artificial Kidney cleans blood across semipermeable cellophane tubes matching osmotic concentration (zero selective reabsorption occurs inside dialysis machine!).',
        ],
        formula: 'Fish: 2-Chamber (Single Circ.) · Amphibians/Reptiles: 3-Chamber · Birds/Mammals: 4-Chamber (Double Circ.)',
      },
    ],
  },

  'c10-bio-control': {
    story:
      'Think of a Neuron like an electrical telegraph wire with a tiny chemical ferry crossing at the end (SYNAPSE): signal races down the long Axon at lightning electrical speed, hits the gap, drops chemical Neurotransmitters (like tiny bottle messages) across the Synapse to trigger the next Dendrite! And if you touch a hot tawa, your Spinal Cord hits Emergency Brake (Reflex Arc) immediately without waiting for slow Brain approval!',
    mnemonic:
      'Plant Hormone Quartet: A-G-C-A = Auxin (Bends towards light), Gibberellin (Tall Stem), Cytokinin (Rapid Cell Split in fruits/seeds), Abscisic Acid (Stops growth & Wilts leaves)!',
    flashcards: [
      { q: 'Receptor check: Which receptors detect Taste vs Smell cleanly?', hint: 'Tongue vs Nose!', a: 'Gustatory Receptors = Taste (Tongue); Olfactory Receptors = Smell (Nose)!' },
      { q: 'Why do tendrils coil rapidly around a bamboo support stick?', hint: 'Check Auxin speed on outer vs touching side!', a: 'Thigmotropism: Auxin migrates to side AWAY from contact → outer cells grow faster → tendril wraps around stick!' },
      { q: 'Which gland is called Master Gland & secretes Growth Hormone (GH)?', hint: 'Sits right beneath the brain.', a: 'Pituitary Gland! Deficiency in childhood = Dwarfism; Excess = Gigantism!' },
    ],
    mistakes: [
      { wrong: 'Writing Touch-Me-Not (Mimosa) leaf folding is caused by Auxin growth', fix: 'Mimosa folding is NASTIC movement (non-directional) caused instantly by changing WATER TURGOR pressure inside pulvinus cells — zero growth involved!' },
      { wrong: 'Confusing Cerebrum (Thinking) with Cerebellum (Balance/Posture)', fix: 'Cerebrum = Forebrain (IQ, Sight, Hearing, Memory); Cerebellum = Hindbrain (Walking straight, cycling, picking up pencil)!' },
    ],
    practice: [
      { q: 'Electrical impulse triggers release of Neurotransmitter chemicals specifically at:', opts: ['Dendrite tip', 'Axon end bulb across Synapse', 'Myelin Sheath'], a: 1 },
      { q: 'Negative Feedback regulation controls blood sugar via Pancreas secreting:', opts: ['Thyroxin', 'Insulin', 'Testosterone'], a: 1 },
    ],
    extraPages: [
      {
        heading: '2. Reflex Arc Flowchart, Tropisms & Endocrine Disorder Table',
        body: [
          'Reflex Arc Route (5-Part Diagram Label Key): Receptor (Heat/Pain) → Sensory Neuron → Spinal Cord (Relay Interneuron) → Motor Neuron → Effector (Arm Muscle withdraws hand!).',
          'Five Plant Tropisms: Phototropism (+ shoot to light), Geotropism (+ root downward), Hydrotropism (+ root to water), Chemotropism (Pollen tube growing towards Ovule chemicals!).',
          'Endocrine Summary: Thyroid (Thyroxin: Carbs/Protein/Fat metabolism; lack of Iodine → Goitre) | Pancreas (Insulin drops blood glucose; lack → Diabetes!) | Adrenal (Adrenaline emergency!) | Testes (Testosterone) | Ovaries (Oestrogen & Progesterone).',
        ],
        solved: {
          q: 'How does Auxin cause a young potted stem kept near a sunny window to bend towards sunlight?',
          steps: [
            'Tip of growing shoot synthesises Auxin hormone evenly.',
            'When light shines asymmetrically from one window side, Auxin diffuses towards the SHADY darker side of the stem.',
            'Higher Auxin concentration stimulates shady-side cells to grow longer faster than sunlit side — curving stem cleanly towards light!',
          ],
          a: 'Auxin accumulates on the SHADIER stem side, speeding cell elongation there and bending shoot towards light!',
        },
        formula: 'Reflex: Stimulus → Receptor → Sensory → Spinal Cord → Motor → Effector',
      },
      {
        heading: '3. Skull/Spinal Protection & Hormone Feedback Mechanism',
        body: [
          'Protection Layers: Delicate Brain sits inside Bony Cranium filled with shock-absorbing Cerebrospinal Fluid (CSF); Spinal Cord sits inside bony Vertebral Column!',
          'Feedback Switch Example: Meal spikes Blood Sugar → Pancreas Beta-cells detect spike & pump more Insulin → Cells absorb sugar → Sugar normalises → Pancreas slows Insulin back down automatically!',
        ],
        formula: 'Involuntary Breathing/BP/Heartbeat = Medulla (Hindbrain) · Memory/Voluntary = Forebrain',
      },
    ],
  },

  'c10-bio-repro': {
    story:
      'Think of Asexual Reproduction as exact Photocopying (1 parent makes identical Clones fast — ideal when stable, zero variation!). Sexual Reproduction shuffles two parent DNA decks via Meiosis (halving chromosomes from 46 → 23 in sperm & egg!), so combining them restores 46 cleanly in Zygote while inventing fresh genetic combinations needed to survive future plagues & climate change!',
    mnemonic:
      'Flower Parts: Stamen = Male ("Men" → Anther + Filament making Pollen)! Pistil/Carpel = Female (Stigma sticky landing pad → Style tube → Ovary with Ovules)! Post-Fertilisation: Ovary → FRUIT · Ovule → SEED!',
    flashcards: [
      { q: 'Why do Testes lie OUTSIDE abdominal cavity inside Scrotum?', hint: 'Sperm factories hate full 37°C body fever!', a: 'Sperm formation needs 2–3°C LOWER temperature than normal 37°C internal body temperature!' },
      { q: 'Compare Self-Pollination vs Cross-Pollination:', hint: 'Same plant vs another plant of same species!', a: 'Self moves pollen within same flower/plant (unisexual flowers like Papaya/Watermelon NEED Cross-Pollination!).' },
      { q: 'How does DNA copying avoid doubling chromosomes every generation?', hint: 'Meiosis cuts n cleanly!', a: 'Germ cells undergo MEIOSIS halving chromosomes to haploid n (23); Fertilisation restores diploid 2n (46)!' },
    ],
    mistakes: [
      { wrong: 'Writing Copper-T / IUCD prevents Sexually Transmitted Diseases (STDs)', fix: 'IUCD (Copper-T) ONLY prevents pregnancy implantation — ONLY Barrier Condoms protect against bacterial (Syphilis/Gonorrhoea) & viral (HIV/Warts) STDs!' },
      { wrong: 'Confusing Regeneration in Planaria with Fragmentation in Spirogyra', fix: 'Spirogyra breaks naturally into pieces upon maturity (Fragmentation); Planaria/Hydra use specialised stem cells if accidentally cut (Regeneration)!' },
    ],
    practice: [
      { q: 'Fertilisation of Egg by Sperm inside human female normally happens in:', opts: ['Uterus', 'Oviduct (Fallopian Tube)', 'Vagina'], a: 1 },
      { q: 'Secretions of Seminal Vesicles & Prostate Gland help Sperms by:', opts: ['Providing fluid transport + fructose nutrition', 'Making DNA haploid', 'Lowering temperature'], a: 0 },
    ],
    extraPages: [
      {
        heading: '2. Vegetative Propagation + Male & Female Anatomy Diagram Key',
        body: [
          'Vegetative Advantage: Grow seedless plants (Banana, Rose, Jasmine, Seedless Orange), bloom flowers/fruits EARLIER than seed plants, and keep exact parent genetic quality (Bryophyllum propagates from leaf-margin buds!).',
          'Male Reproductive Flow: Testes (Testosterone + Sperms) → Vas Deferens → Seminal Vesicle & Prostate (Fluid food!) → Urethra (shared urine+semen duct).',
          'Female Reproductive Flow: Ovaries (Egg + Oestrogen) → Oviduct (Site of Fertilisation!) → Uterus (Zygote divides into Embryo & implants cleanly!) → Placenta nurtures until birth.',
        ],
        solved: {
          q: 'Classify contraceptive methods into 4 types and explain how Oral Pills prevent pregnancy.',
          steps: [
            '1) Mechanical Barrier: Condoms/Diaphragms block sperm meeting egg (+ STD shield).',
            '2) Chemical Hormonal Pills: Alter female Oestrogen/Progesterone levels halting OVULATION (no egg released — slight side effect risk).',
            '3) IUCDs: Copper-T placed inside uterus blocks embryo implantation.',
            '4) Surgical: Vasectomy (cut/tie Vas Deferens in male) & Tubectomy (cut/tie Fallopian tubes in female — blocks gamete transport!).',
          ],
          a: 'Four methods: Barrier (Condom), Oral Hormonal Pills (stop egg release), IUCD (Copper-T blocks implantation), Surgical (Vasectomy/Tubectomy).',
        },
        formula: 'Seed Parts: Cotyledon (Food Store) · Plumule (Future Shoot) · Radicle (Future Root)',
      },
      {
        heading: '3. Why Variation Aids Evolution + Unfertilised vs Fertilised Egg Fate',
        body: [
          'If global water warms by 5°C, identical bacterial clones all perish together — whereas even 2 heat-resistant variants survive & rebuild the species!',
          'Note on Unisexual Flowers (Papaya, Watermelon) vs Bisexual (Hibiscus, Mustard): Bisexual flowers carry BOTH stamens and pistil.',
        ],
        formula: 'Pollination = Pollen Transfer → Pollen Tube carries Male Germ Cell to Egg in Ovule → Zygote → Seed!',
      },
    ],
  },

  'c10-bio-heredity': {
    story:
      'Think of Dominant vs Recessive alleles like two voices in one mic: Capital "T" shouts over shy lowercase "t" — so "Tt" plants STILL grow Tall even though they secretly carry dwarf trait "t"! Only when two shy lowercase "t" meet ("tt") does Dwarfism show up. And inside our Environment, plants only catch ~1% of Sun rays hitting leaves, then pass just 10% up each animal rung!',
    mnemonic:
      'Geno- vs Phenotype: "G" = Genetic letters (1:2:1 TT:Tt:tt) | "Ph" = Physical Look (3 Tall : 1 Dwarf)! XY Boy Maker: Father gives X (Girl) or Y (Boy) — Mother ALWAYS gives X!',
    flashcards: [
      { q: 'In Mendel’s Experiment crossing Violet Flower (WW) × White Flower (ww), what appears in F₁ & F₂?', hint: 'All F₁ look Dominant; F₂ splits 3:1!', a: '100% Violet (Ww) in F₁! Selfing F₁ gives 3 Violet : 1 White in F₂ (1 WW : 2 Ww : 1 ww)!' },
      { q: 'Can you test whether a Trait is Dominant or Recessive without crossing?', hint: 'F₁ generation reveals Dominant trait immediately!', a: 'Yes! When two contrasting pure parents cross, whichever trait expresses in F₁ progeny is Dominant!' },
      { q: 'Why cannot Acquired muscles/skills (like bodybuilding or ear-piercing) pass to babies?', hint: 'Change stays in Somatic non-reproductive cells!', a: 'Only changes inside Germ-cell DNA (Sperm/Egg) inherit; bodily somatic traits do NOT edit germ DNA!' },
    ],
    mistakes: [
      { wrong: 'Claiming only ~10% of SUNLIGHT is captured by green leaves', fix: 'Plants trap ONLY ~1% of total sunlight falling on leaves! The 10% Lindeman Rule starts FROM Plants → Herbivores → Carnivores!' },
      { wrong: 'Writing Ozone forms cleanly by breathing O₂ alone', fix: 'High-energy UV splits O₂ → O + O first; free oxygen atom O combines with O₂ forming O₃ (O₂ + O → O₃)!' },
    ],
    practice: [
      { q: 'Crossing pure Round-Yellow (RRYY) × Wrinkled-Green (rryy) produces how many NEW recombinant traits in F₂ (9:3:3:1)?', opts: ['Round-Yellow & Wrinkled-Green only', 'Round-Green (3) & Wrinkled-Yellow (3) — Independent Assortment!', '100% same as parents'], a: 1 },
      { q: 'Why are Plastic bags & Glass bottles non-biodegradable?', opts: ['Enzymes are SPECIFIC in action and lack tools to break man-made plastic bonds', 'Sunlight dissolves them', 'They vanish in soil'], a: 0 },
    ],
    extraPages: [
      {
        heading: '2. Complete Mendel Monohybrid & Dihybrid Punnett Grid Key',
        body: [
          'Why Mendel chose Garden Pea (Pisum sativum): 7 crisp contrasting pairs, short lifespan, easy self & cross pollination, large seed batches!',
          'Dihybrid Cross Proof (RRYY × rryy): F₁ = RrYy (100% Round Yellow). Selfing F₁ yields 4 gametes (RY, Ry, rY, ry) × 4 = 16 boxes splitting strictly 9 Round-Yellow : 3 Round-Green : 3 Wrinkled-Yellow : 1 Wrinkled-Green — proving traits inherit INDEPENDENTLY!',
          'Hormone-Gene Link: Tall gene triggers plenty of plant Growth Hormone; mutant defective enzyme gene makes less hormone → Short/Dwarf plant!',
        ],
        solved: {
          q: 'A man with Blood Group A marries a woman with Blood Group O and their daughter has Blood Group O. Can you determine which trait (A or O) is dominant from this info alone?',
          steps: [
            'Check possibility 1 (Suppose A is dominant): Father must be heterozygous Iᴬi, Mother ii ⇒ Children get 50% Iᴬi (Group A) and 50% ii (Group O) — POSSIBLE!',
            'Check possibility 2 (Suppose O is dominant): Father ii (only recessive), Mother Iᴼi ⇒ Still possible to give daughter Group O (Iᴼi)!',
            'Therefore, from this single family tree alone WITHOUT knowing parents’ homozygosity, we CANNOT say conclusively which is dominant! (In real genetics, Iᴬ is dominant over i).',
          ],
          a: 'Insufficient data here alone — both hypotheses produce Group O child; biologically, A (Iᴬ) is dominant over O (i).',
        },
        formula: 'Sunlight Trap = 1%   |   Trophic Flow = 10%   |   CFCs deplete O₃ in Stratosphere',
      },
      {
        heading: '3. Food Web Stability, Ozone Chemistry & Waste Segregation',
        body: [
          'Why Aquarium needs regular cleaning unlike Natural Pond: Aquarium is an INCOMPLETE artificial ecosystem lacking soil bacteria/fungi Decomposers to recycle wastes!',
          'CFC Trap Alternatives: Global 1987 Montreal Protocol mandated CFC-free refrigerators & aerosols to let Stratospheric Ozone layer recover.',
        ],
        formula: 'O₂ —UV→ [O] + [O]   |   O₂ + [O] → O₃ (Ozone Shield)   |   Green Bin = Wet Bio · Blue Bin = Dry Recyclable',
      },
    ],
  },
}
