/* ─── CONNECTED ORGANIC CHEMISTRY SUPERHIGHWAY (CLASS 10 → 11 → 12 → JEE/NEET) ───
   Unifies EVERY major organic functional group — from simple Methane / Ethene / Benzene
   to Alcohols, Carbonyls, Acids, Amines, Diazonium & Phenol — with a real BFS
   any-compound-to-any-compound synthesis pathfinder, famous Board conversion chains,
   all name reactions, and chemical distinction tests. */

export const COMPOUND_NODES = [
  { id: 'alkane', label: 'Alkane', formula: 'R−H / CH₄', lane: 'aliphatic', color: '#1B3B82', x: 52, y: 62 },
  { id: 'alkene', label: 'Alkene', formula: 'CH₂=CH₂', lane: 'aliphatic', color: '#1E6F4E', x: 162, y: 62 },
  { id: 'alkyne', label: 'Alkyne', formula: 'HC≡CH', lane: 'aliphatic', color: '#9A3412', x: 274, y: 62 },
  { id: 'haloalkane', label: 'Haloalkane', formula: 'R−X', lane: 'aliphatic', color: '#B8322E', x: 52, y: 128 },
  { id: 'grignard', label: 'Grignard', formula: 'R−MgX', lane: 'aliphatic', color: '#6D28D9', x: 52, y: 192 },
  { id: 'alcohol', label: 'Alcohol', formula: 'R−OH', lane: 'aliphatic', color: '#0369A1', x: 162, y: 128 },
  { id: 'ether', label: 'Ether', formula: 'R−O−R′', lane: 'aliphatic', color: '#0F766E', x: 162, y: 192 },
  { id: 'aldehyde', label: 'Aldehyde / Ketone', formula: 'R−CHO / R₂CO', lane: 'aliphatic', color: '#B45309', x: 274, y: 128 },
  { id: 'acid', label: 'Carboxylic Acid', formula: 'R−COOH', lane: 'aliphatic', color: '#B8322E', x: 392, y: 128 },
  { id: 'acyl', label: 'Acyl Chloride', formula: 'R−COCl', lane: 'aliphatic', color: '#9F1239', x: 392, y: 62 },
  { id: 'ester', label: 'Ester', formula: 'R−COOR′', lane: 'aliphatic', color: '#047857', x: 504, y: 62 },
  { id: 'amide', label: 'Amide', formula: 'R−CONH₂', lane: 'aliphatic', color: '#4338CA', x: 504, y: 128 },
  { id: 'nitrile', label: 'Nitrile (Cyanide)', formula: 'R−C≡N', lane: 'aliphatic', color: '#7E22CE', x: 274, y: 192 },
  { id: 'amine', label: '1° Amine', formula: 'R−NH₂', lane: 'aliphatic', color: '#0369A1', x: 392, y: 192 },

  // Aromatic Highway (bridged via HC≡CH trimerisation & Benzene EAS!)
  { id: 'benzene', label: 'Benzene', formula: 'C₆H₆', lane: 'aromatic', color: '#1B3B82', x: 52, y: 318 },
  { id: 'chlorobenzene', label: 'Haloarene', formula: 'Ar−Cl', lane: 'aromatic', color: '#B8322E', x: 162, y: 276 },
  { id: 'toluene', label: 'Toluene', formula: 'Ph−CH₃', lane: 'aromatic', color: '#1E6F4E', x: 162, y: 364 },
  { id: 'nitrobenzene', label: 'Nitrobenzene', formula: 'Ph−NO₂', lane: 'aromatic', color: '#9A3412', x: 274, y: 318 },
  { id: 'aniline', label: 'Aniline', formula: 'Ph−NH₂', lane: 'aromatic', color: '#6D28D9', x: 392, y: 318 },
  { id: 'diazonium', label: 'Diazonium Salt', formula: 'Ar−N₂⁺Cl⁻', lane: 'aromatic', color: '#B8322E', x: 504, y: 318 },
  { id: 'phenol', label: 'Phenol', formula: 'Ph−OH', lane: 'aromatic', color: '#0F766E', x: 392, y: 376 },
  { id: 'benzaldehyde', label: 'Benzaldehyde', formula: 'Ph−CHO', lane: 'aromatic', color: '#B45309', x: 274, y: 376 },
  { id: 'benzoic', label: 'Benzoic Acid', formula: 'Ph−COOH', lane: 'aromatic', color: '#9F1239', x: 504, y: 376 },
]

export const REACTION_EDGES = [
  // Aliphatic Core
  { from: 'alkane', to: 'haloalkane', reagent: 'Cl₂ / hν (sunlight)', cond: 'Free Radical Sub.', name: 'Halogenation', delta: '0C', trap: 'Gives mono + poly mixture unless alkane is in excess.' },
  { from: 'haloalkane', to: 'alkane', reagent: 'Na / dry ether (Wurtz) OR Zn + H⁺', cond: 'Dry Ether for Wurtz', name: 'Wurtz (×2C) / Reduction', delta: '×2C / 0C', trap: 'Wurtz gives symmetrical EVEN-carbon alkanes cleanly; mixed halides give 3 messy products!' },
  { from: 'haloalkane', to: 'alkene', reagent: 'alc. KOH, Δ (β-Elimination)', cond: 'E2 Zaitsev', name: 'Dehydrohalogenation', delta: '0C', trap: 'AQUEOUS KOH substitutes (−OH); ALCOHOLIC KOH eliminates to Alkene (=)!' },
  { from: 'alkene', to: 'haloalkane', reagent: 'HX (Markovnikov) or HBr + R₂O₂', cond: 'Peroxide gives Anti-M', name: 'Hydrohalogenation', delta: '0C', trap: 'Peroxide Kharasch effect ONLY works with HBr — NEVER HCl or HI!' },
  { from: 'alkene', to: 'alcohol', reagent: 'H⁺/H₂O (Mark.) or B₂H₆ then H₂O₂/OH⁻', cond: 'HBO gives Anti-M 1°', name: 'Hydration / HBO', delta: '0C', trap: 'Acid hydration can rearrange carbocation (Hydride/Methyl shift); HBO never rearranges!' },
  { from: 'alkene', to: 'aldehyde', reagent: '1. O₃  2. Zn / H₂O', cond: 'Reductive Ozonolysis', name: 'Ozonolysis', delta: 'Cut C=C', trap: 'Chop C=C in half & put =O on each cut end! Uses H₂O₂ → oxidises to Acid instead.' },
  { from: 'alkene', to: 'alkyne', reagent: 'Br₂/CCl₄ then 2 alc. KOH + NaNH₂', cond: 'Vicinal dihalide → ≡', name: 'Double Elimination', delta: '0C', trap: 'Step-1 alc. KOH forms vinyl bromide; step-2 needs stronger NaNH₂ to make C≡C!' },
  { from: 'alkyne', to: 'alkene', reagent: 'H₂ / Pd-BaSO₄ (cis) or Na/liq.NH₃ (trans)', cond: 'Lindlar vs Birch', name: 'Controlled Reduction', delta: '0C', trap: 'Lindlar (Pd/CaCO₃+quinoline) gives CIS-alkene; Na/liq. NH₃ gives TRANS-alkene!' },
  { from: 'alkyne', to: 'aldehyde', reagent: 'HgSO₄ + dil. H₂SO₄ (333 K)', cond: 'Kucherov Hydration', name: 'Alkyne Hydration', delta: '0C', trap: 'ONLY Ethyne gives Ethanal (Aldehyde); all higher alkynes give Ketones!' },
  { from: 'alkyne', to: 'benzene', reagent: 'Red hot Fe / Cu tube (873 K)', cond: 'Cyclic Trimerisation', name: 'Aromatisation', delta: '3× C₂ → C₆', trap: 'Instant bridge from Aliphatic gases straight into Aromatic Benzene chemistry!' },

  // Haloalkane <-> Grignard <-> Alcohol <-> Nitrile <-> Amine
  { from: 'haloalkane', to: 'grignard', reagent: 'Mg / dry ether', cond: 'Zero moisture!', name: 'Grignard Prep', delta: '0C', trap: 'Even traces of H₂O / −OH destroy R−MgX instantly back to Alkane (R−H)!' },
  { from: 'grignard', to: 'alcohol', reagent: 'HCHO (→1°) / RCHO (→2°) / R₂CO (→3°), H₃O⁺', cond: '+R group joins carbonyl C', name: 'Grignard Carbonyl Add', delta: '+C chain', trap: 'Formaldehyde ALWAYS builds 1° Alcohol; other Aldehydes → 2°; Ketones → 3°!' },
  { from: 'grignard', to: 'acid', reagent: 'CO₂ (Dry Ice), then H₃O⁺', cond: 'Nucleophilic attack on O=C=O', name: 'Carboxylation (+1C)', delta: '+1C', trap: 'Clean +1 carbon upgrade directly from Alkyl Halide → Carboxylic Acid!' },
  { from: 'haloalkane', to: 'alcohol', reagent: 'aq. KOH or moist Ag₂O, Δ', cond: 'SN2 (1°) / SN1 (3°)', name: 'Nucleophilic Sub', delta: '0C', trap: '3° Haloalkane with warm KOH prefers elimination (Alkene) over substitution!' },
  { from: 'alcohol', to: 'haloalkane', reagent: 'SOCl₂ / Pyridine (Darzen) or PX₅ / HX', cond: 'SO₂↑ + HCl↑ escape', name: 'Darzen Chlorination', delta: '0C', trap: 'SOCl₂ is the best lab method because BOTH byproducts (SO₂, HCl) are gases leaving pure R−Cl!' },
  { from: 'alcohol', to: 'alkene', reagent: 'conc. H₂SO₄ (443 K) or Al₂O₃ (623 K)', cond: 'Acid Dehydration', name: 'Dehydration', delta: '0C', trap: 'At 443 K Ethanol gives Ethene; at 413 K excess Ethanol gives Diethyl Ether!' },
  { from: 'alcohol', to: 'ether', reagent: '1. Na → R−ONa   2. R′−X (1° ONLY!)', cond: 'Williamson Synthesis', name: 'Williamson Ether', delta: 'Combines R+R′', trap: 'Substrate R′−X MUST be 1° (or methyl); 3° R′−X with alkoxide gives Alkene via E2!' },
  { from: 'haloalkane', to: 'nitrile', reagent: 'alc. KCN (SN2 → −CN)', cond: 'Cyanide vs AgCN', name: 'Kolbe Nitrile (+1C)', delta: '+1C', trap: 'KCN is ionic → Cyanide (R−CN); AgCN is covalent → Isocyanide (R−NC)!' },
  { from: 'nitrile', to: 'acid', reagent: 'H⁺ / H₂O (Complete Hydrolysis)', cond: 'Reflux in acid', name: 'Nitrile Hydrolysis', delta: '0C', trap: 'Partial cold H₂O/H⁺ stops at Amide (R−CONH₂); warm H⁺/H₂O finishes at Acid!' },
  { from: 'nitrile', to: 'amide', reagent: 'conc. HCl / H₂O (Partial Hydrolysis)', cond: 'Cold 25°C / H₂O₂+OH⁻', name: 'Partial Hydration', delta: '0C', trap: 'Clean route to Primary Amide preserving carbon count!' },
  { from: 'nitrile', to: 'amine', reagent: 'H₂/Ni or LiAlH₄ or Na/C₂H₅OH (Mendius)', cond: '4[H] Reduction', name: 'Mendius Reduction', delta: '0C (stepped up)', trap: 'Pairs with KCN to step up an Alcohol/Halide to a 1° Amine with +1 Carbon!' },
  { from: 'nitrile', to: 'aldehyde', reagent: 'SnCl₂ + HCl then H₃O⁺ (OR DIBAL-H)', cond: 'Dry HCl + boil H₂O', name: 'Stephen Reduction', delta: '0C', trap: 'Turns R−CN cleanly into R−CHO without over-reducing to alcohol!' },
  { from: 'haloalkane', to: 'amine', reagent: 'Phthalimide + KOH then R−X, NaOH(aq)', cond: 'Gabriel Synthesis', name: 'Gabriel Phthalimide', delta: '0C', trap: 'Produces PURE 1° Aliphatic Amine only — NEVER works for Aniline (Ar−X resists SN2)!' },

  // Oxidation-Reduction Spine: Alcohol <-> Aldehyde/Ketone <-> Acid <-> Derivatives
  { from: 'alcohol', to: 'aldehyde', reagent: 'PCC / CH₂Cl₂ (1°→CHO) or Cu / 573 K', cond: 'Mild anhydrous oxidiser', name: 'Controlled Oxidation', delta: '0C', trap: 'Use PCC or Cu/573K to STOP cleanly at Aldehyde! Aqueous KMnO₄ pushes straight to Acid!' },
  { from: 'aldehyde', to: 'alcohol', reagent: 'NaBH₄ (mild) or LiAlH₄ or H₂/Ni', cond: 'Hydride Transfer', name: 'Carbonyl Reduction', delta: '0C', trap: 'NaBH₄ reduces C=O gently WITHOUT touching C=C double bonds or Esters!' },
  { from: 'aldehyde', to: 'alkane', reagent: 'Zn−Hg/conc. HCl (Clemmensen) or N₂H₄/KOH (Wolff)', cond: 'Acidic vs Basic', name: 'Deoxygenation', delta: '0C', trap: 'If acid-sensitive −OH group exists use Wolff-Kishner; if base-sensitive halide exists use Clemmensen!' },
  { from: 'alcohol', to: 'acid', reagent: 'KMnO₄/KOH then H⁺  OR  CrO₃−H₂SO₄ (Jones)', cond: 'Strong Oxidation', name: 'Complete Oxidation', delta: '0C', trap: 'Only 1° alcohols oxidise cleanly to Carboxylic Acids of same carbon count!' },
  { from: 'aldehyde', to: 'acid', reagent: 'KMnO₄ / K₂Cr₂O₇ or Tollens/Fehling', cond: 'Even mild Ag⁺ oxidises −CHO!', name: 'Aldehyde Oxidation', delta: '0C', trap: 'Ketones do NOT react with mild Tollens/Fehling — only Aldehydes give Silver Mirror!' },
  { from: 'acid', to: 'alcohol', reagent: 'LiAlH₄ / ether, then H₃O⁺ (B₂H₆ also works)', cond: 'Strong Hydride', name: 'Acid Reduction', delta: '0C', trap: 'NaBH₄ CANNOT reduce Carboxylic Acids or Esters — use LiAlH₄ or convert via Ester!' },
  { from: 'acid', to: 'alkane', reagent: 'NaOH + CaO (Soda-lime), Δ  OR  Kolbe Electrolysis', cond: '−1C vs ×2−2C', name: 'Decarboxylation (−1C)', delta: '−1C', trap: 'Golden Step-Down! Soda-lime removes entire −CO₂ group (CH₃COONa → CH₄)!' },
  { from: 'acid', to: 'acyl', reagent: 'SOCl₂ / Δ (or PCl₅ / PCl₃)', cond: 'Reflux anhydrous', name: 'Acyl Halide Prep', delta: '0C', trap: 'Most reactive acid derivative — unlocks Rosenmund & Esterification cleanly!' },
  { from: 'acyl', to: 'aldehyde', reagent: 'H₂ / Pd−BaSO₄ + S/Quinoline (Poisoned)', cond: 'Boiling xylene', name: 'Rosenmund Reduction', delta: '0C', trap: 'BaSO₄ catalyst poison stops reduction cleanly at Aldehyde (not Alcohol)!' },
  { from: 'acyl', to: 'amide', reagent: 'NH₃ (excess) → R−CONH₂ + HCl', cond: 'Quick ammonolysis', name: 'Ammonolysis', delta: '0C', trap: 'Reversible heat reaction from Acid+NH₃ must pass through Ammonium salt Δ!' },
  { from: 'acid', to: 'ester', reagent: 'R′−OH + conc. H₂SO₄, Δ', cond: 'Fischer Equilibrium', name: 'Esterification', delta: '+R′', trap: 'conc. H₂SO₄ absorbs water to push reversible fruity-smell Ester equilibrium forward!' },
  { from: 'ester', to: 'acid', reagent: 'H₃O⁺ (or NaOH, Δ → Saponification salt)', cond: 'Hydrolysis / Soap', name: 'Ester Hydrolysis', delta: 'Cleaves −OR′', trap: 'Base hydrolysis (Saponification) is irreversible because RCOO⁻ resists nucleophiles!' },
  { from: 'acid', to: 'amide', reagent: 'NH₃ followed by Strong Heat Δ', cond: 'RCOONH₄ −H₂O→ RCONH₂', name: 'Amide Formation', delta: '0C', trap: 'Must write Δ symbol above arrow — without heat you only get ionic salt!' },
  { from: 'amide', to: 'nitrile', reagent: 'P₂O₅ or POCl₃, Δ (Dehydration)', cond: 'Removes −H₂O', name: 'Amide Dehydration', delta: '0C', trap: 'Reverse of partial nitrile hydrolysis! Connects Amide ↔ Nitrile!' },
  { from: 'amide', to: 'amine', reagent: 'Br₂ + 4 NaOH (or KOBr)', cond: 'Step-Down −1 Carbon!', name: 'Hofmann Bromamide (−1C)', delta: '−1C', trap: 'Most famous Board −1C Step-Down! R−CONH₂ loses its carbonyl C as CO₃²⁻ → R−NH₂!' },
  { from: 'amine', to: 'alcohol', reagent: 'NaNO₂ + HCl (0–5°C), then H₂O warm', cond: 'Unstable Aliphatic N₂⁺', name: 'Diazotisation (Aliph.)', delta: '0C', trap: 'Aliphatic diazonium immediately releases N₂↑ gas giving Alcohol cleanly; Aromatic stays stable at 0–5°C!' },

  // Aromatic Highway
  { from: 'benzene', to: 'chlorobenzene', reagent: 'Cl₂ / anhy. FeCl₃ (dark, cold)', cond: 'Electrophilic Sub.', name: 'Halogenation (EAS)', delta: '0C', trap: 'Dark + FeCl₃ = ring Cl; Sunlight + heat without FeCl₃ = BHC C₆H₆Cl₆!' },
  { from: 'benzene', to: 'toluene', reagent: 'CH₃Cl + anhy. AlCl₃', cond: 'Friedel-Crafts Alkylation', name: 'Friedel-Crafts (+1C)', delta: '+1C', trap: 'Friedel-Crafts FAILS on Aniline (NH₂⁺AlCl₃⁻ salts!) & strong −NO₂ deactivated rings!' },
  { from: 'benzene', to: 'nitrobenzene', reagent: 'conc. HNO₃ + conc. H₂SO₄ (323–333 K)', cond: 'NO₂⁺ Nitronium Ion', name: 'Nitration', delta: '0C', trap: 'H₂SO₄ acts as proton donor (Acid) helping HNO₃ behave as a Base generating NO₂⁺!' },
  { from: 'benzene', to: 'benzaldehyde', reagent: 'CO + HCl / anhy. AlCl₃ + CuCl', cond: 'High pressure', name: 'Gattermann-Koch', delta: '+1C', trap: 'Builds Benzaldehyde in 1 shot straight from Benzene!' },
  { from: 'toluene', to: 'benzaldehyde', reagent: 'CrO₂Cl₂ / CS₂ then H₃O⁺ (OR CrO₃ + Ac₂O)', cond: 'Etard Complex Stops Over-Ox', name: 'Etard Reaction', delta: '0C', trap: 'Stops methyl → aldehyde; warm KMnO₄ pushes any alkyl chain ALL the way to Benzoic Acid!' },
  { from: 'toluene', to: 'benzoic', reagent: 'alk. KMnO₄, Δ then H₃O⁺', cond: 'Vigorous side-chain ox.', name: 'Side-Chain Oxidation', delta: '0C', trap: 'Whether Ph−CH₃ or Ph−CH₂CH₂CH₃, alkaline KMnO₄ cuts ANY benzylic alkyl with α-H to Ph−COOH!' },
  { from: 'chlorobenzene', to: 'phenol', reagent: 'NaOH (623 K, 300 atm) then HCl', cond: 'Dow’s Process', name: 'Dow Process', delta: '0C', trap: 'Aryl C−Cl has double-bond resonance, needing harsh 623K/300atm (unless o/p −NO₂ groups help!).' },
  { from: 'nitrobenzene', to: 'aniline', reagent: 'Sn + HCl OR Fe + HCl OR H₂/Pd', cond: '6[H] Reduction', name: 'Nitro Reduction', delta: '0C', trap: 'Industrially Fe + HCl is preferred because FeCl₂ hydrolyses regenerating catalytic HCl!' },
  { from: 'aniline', to: 'diazonium', reagent: 'NaNO₂ + HCl at 273–278 K (0–5°C)', cond: 'Ice-cold Diazotisation', name: 'Sandmeyer Gateway', delta: '0C', trap: 'Temperature MUST stay 0–5°C! Warm above 10°C hydrolyses Diazonium straight into Phenol + N₂↑!' },
  { from: 'diazonium', to: 'phenol', reagent: 'Warm H₂O / H⁺ (283 K+)', cond: 'Just warm in water!', name: 'Diazonium → Phenol', delta: '0C', trap: 'Best clean aromatic route Benzene → Nitro → Aniline → Diazonium → Phenol!' },
  { from: 'diazonium', to: 'chlorobenzene', reagent: 'CuCl/HCl (Sandmeyer) or KI (Iodo) or HBF₄/Δ (Fluoro)', cond: 'Universal Ring Substitution', name: 'Sandmeyer / Balz', delta: '0C', trap: 'KI needs NO Cu salt (just warm)! HBF₄ + Δ (Balz-Schiemann) puts F on benzene; CuCN adds −CN!' },
  { from: 'diazonium', to: 'benzene', reagent: 'H₃PO₂ + H₂O (or CH₃CH₂OH)', cond: 'Deamination', name: 'Diazo Removal (−NH₂)', delta: '0C', trap: 'Secret weapon to place substituents first using Aniline o/p directing power, then erase −NH₂!' },
  { from: 'diazonium', to: 'benzoic', reagent: '1. CuCN/KCN → Ph−CN   2. H⁺ / H₂O Δ', cond: 'Through Benzonitrile', name: 'Diazonium → Benzoic', delta: '+1C', trap: 'Gives clean +1 Carbon Benzoic Acid directly from Aniline!' },
  { from: 'diazonium', to: 'nitrile', reagent: 'CuCN / KCN', cond: 'Sandmeyer Cyanation', name: 'Diazo → Nitrile', delta: '+1C', trap: 'Also connects Aromatic ring into the Aliphatic −CN → −CH₂NH₂ / −COOH hub!' },
  { from: 'phenol', to: 'benzene', reagent: 'Zn dust, Δ (Distillation)', cond: 'Reductive Deoxygenation', name: 'Zinc Dust Distillation', delta: '0C', trap: 'Classic 1-step Board eraser: turns Phenol → Benzene!' },
  { from: 'phenol', to: 'benzaldehyde', reagent: 'CHCl₃ + aq. NaOH (340 K), then H⁺', cond: 'Dichlorocarbene :CCl₂', name: 'Reimer-Tiemann', delta: '+1C (ortho)', trap: 'Gives Salicylaldehyde! Using CCl₄ instead of CHCl₃ gives Salicylic Acid directly!' },
  { from: 'phenol', to: 'benzoic', reagent: '1. NaOH+CO₂ (400K, 4–7atm) → Salicylic Acid  (Kolbe)', cond: 'Then Acetylate → Aspirin!', name: 'Kolbe → Aspirin', delta: '+1C', trap: 'Salicylic acid + Ac₂O/H⁺ yields Aspirin (acetylsalicylic acid analgesic)!' },
  { from: 'benzaldehyde', to: 'benzoic', reagent: 'KMnO₄ / Tollens Reagent', cond: 'Wait: NO Fehling!', name: 'Tollens Only', delta: '0C', trap: 'Benzaldehyde gives Silver Mirror with Tollens, EXCEPT fails Fehling Test!' },
  { from: 'benzoic', to: 'benzamide_unused', reagent: '', cond: '', name: '', delta: '', trap: '' },
  { from: 'benzoic', to: 'amide', reagent: 'NH₃, Δ → Ph−CONH₂', cond: 'Via Ammonium Benzoate', name: 'Benzoic → Benzamide', delta: '0C', trap: 'Follow with Br₂ + 4NaOH (Hofmann) to walk straight back to Aniline (−1C)!' },
  { from: 'amide', to: 'aniline', reagent: 'Br₂ + 4 NaOH (when R = Ph−)', cond: 'Benzamide → Aniline (−1C)', name: 'Hofmann Aromatic', delta: '−1C', trap: 'Connects Carboxylic Acids & Amides right back to Aromatic Amines!' },
].filter((e) => e.reagent)

/* True shortest-path BFS across the directed reaction network */
export function findSynthesisPath(startId, targetId) {
  if (!startId || !targetId) return []
  if (startId === targetId) return []
  const queue = [[startId]]
  const seen = new Set([startId])
  while (queue.length > 0) {
    const path = queue.shift()
    const cur = path[path.length - 1]
    const outgoing = REACTION_EDGES.filter((e) => e.from === cur)
    for (const edge of outgoing) {
      if (edge.to === targetId) {
        const edges = []
        const full = [...path, edge.to]
        for (let i = 0; i < full.length - 1; i++) {
          edges.push(REACTION_EDGES.find((x) => x.from === full[i] && x.to === full[i + 1]))
        }
        return edges
      }
      if (!seen.has(edge.to)) {
        seen.add(edge.to)
        queue.push([...path, edge.to])
      }
    }
  }
  return null
}

export const FAMOUS_CONVERSIONS = [
  {
    id: 'conv-ch4-acetone',
    title: 'Methane (CH₄) → Ethanoic Acid / Acetone',
    level: 'Class 12 · 3M / 5M Classic',
    path: ['alkane', 'haloalkane', 'nitrile', 'acid'],
    summary: 'CH₄ —(Cl₂/hν)→ CH₃Cl —(alc. KCN, +1C)→ CH₃CN —(H₃O⁺)→ CH₃COOH! (Add Ca(OH)₂ dry distill Δ → Acetone!)',
    boardTip: 'Never forget dry-ether Wurtz Na when asked Methane → Ethane (doubles 1C → 2C cleanly in step 2!).',
  },
  {
    id: 'conv-etoh-propan2ol',
    title: 'Ethanol (2C) → Propan-2-ol / Propanoic Acid (+1C Chain Climb)',
    level: 'Class 12 · Step-Up Ladder',
    path: ['alcohol', 'haloalkane', 'grignard', 'acid'],
    summary: 'CH₃CH₂OH —(SOCl₂)→ CH₃CH₂Cl —(Mg/dry ether)→ CH₃CH₂MgCl —(CO₂, H₃O⁺)→ CH₃CH₂COOH (or + HCHO → Propan-1-ol)!',
    boardTip: 'For Propan-2-ol specifically: oxidise Ethanol —(PCC)→ CH₃CHO, then add CH₃MgBr/H₃O⁺ → Propan-2-ol in 2 steps!',
  },
  {
    id: 'conv-stepdown-amine',
    title: 'Propanoic Acid (3C) → Ethanamine (2C · Hofmann −1C)',
    level: 'Class 12 · Most Repeated Conversion',
    path: ['acid', 'amide', 'amine'],
    summary: 'CH₃CH₂COOH —(NH₃, Δ)→ CH₃CH₂CONH₂ —(Br₂ + 4NaOH)→ CH₃CH₂NH₂ (−1 Carbon!)',
    boardTip: 'Want Ethanol next? Treat Ethanamine with cold NaNO₂ + HCl → CH₃CH₂OH + N₂↑!',
  },
  {
    id: 'conv-benzene-aspirin',
    title: 'Benzene → Phenol → Salicylic Acid → Aspirin (Painkiller!)',
    level: 'Class 12 · Multi-Step Ring Chain',
    path: ['benzene', 'chlorobenzene', 'phenol', 'benzoic'],
    summary: 'C₆H₆ —(Cl₂/FeCl₃)→ PhCl —(NaOH 623K, H⁺)→ Phenol —(Kolbe NaOH+CO₂, 400K)→ Salicylic Acid —(Ac₂O/H⁺)→ Aspirin!',
    boardTip: 'Industrial Cumene route (Benzene + Propene/H₃PO₄ → Cumene + O₂/H₃O⁺ → Phenol + Acetone) gives two huge products simultaneously!',
  },
  {
    id: 'conv-aniline-dye',
    title: 'Nitrobenzene → Aniline → Diazonium → Orange Azo Dye',
    level: 'Class 12 · Diazonium Hub',
    path: ['benzene', 'nitrobenzene', 'aniline', 'diazonium'],
    summary: 'Ph−NO₂ —(Sn/HCl)→ Ph−NH₂ —(NaNO₂+HCl, 0–5°C)→ Ph−N₂⁺Cl⁻ —(Phenol, pH 9–10)→ p-Hydroxyazobenzene (Orange Dye!)',
    boardTip: 'With β-Naphthol → Scarlet Red Dye! With Aniline at pH 4–5 → p-Aminoazobenzene (Yellow Dye!).',
  },
  {
    id: 'conv-toluene-nitro',
    title: 'Benzene → m-Nitrobenzoic Acid vs p-Nitrobenzoic Acid',
    level: 'Class 12 · Order-Matters Trap!',
    path: ['benzene', 'toluene', 'benzoic'],
    summary: 'For PARA: Toluene(o/p!) —(HNO₃/H₂SO₄)→ p-Nitrotoluene —(KMnO₄)→ p-Nitrobenzoic. For META: Toluene —(KMnO₄)→ Benzoic Acid (m-directing!) —(HNO₃/H₂SO₄)→ m-Nitrobenzoic!',
    boardTip: 'Directing effect DECIDES reaction order: put −CH₃ (o/p) BEFORE nitrating to get Para; oxidise to −COOH (meta) FIRST to get Meta!',
  },
]

export const NAME_REACTIONS = [
  { cat: 'Step-Up (+1C / ×2C)', name: 'Wurtz & Wurtz-Fittig', eq: '2 R−X + 2 Na —(dry ether)→ R−R + 2 NaX  |  Ar−X + R−X + 2 Na → Ar−R', note: 'Doubles chain length cleanly in alkyl halides; attaches alkyl groups to aryl rings.' },
  { cat: 'Step-Up (+1C / ×2C)', name: 'Kolbe Nitrile + Stephen', eq: 'R−X + alc.KCN → R−CN —(SnCl₂/HCl, H₂O)→ R−CHO  |  (or H₃O⁺ → R−COOH)', note: 'Universal +1 Carbon ladder linking Halides → Aldehydes, Acids & 1° Amines.' },
  { cat: 'Step-Down (−1C)', name: 'Hofmann Bromamide', eq: 'R−CONH₂ + Br₂ + 4 NaOH → R−NH₂ + Na₂CO₃ + 2 NaBr + 2 H₂O', note: 'Removes carbonyl carbon to form Primary Amine with 1 fewer carbon.' },
  { cat: 'Step-Down (−1C)', name: 'Soda-Lime Decarboxylation', eq: 'R−COONa + NaOH —(CaO, Δ)→ R−H + Na₂CO₃', note: 'Drops 1 carbon completely from Carboxylic salt down to Alkane.' },
  { cat: 'Carbonyl', name: 'Aldol vs Cross-Aldol', eq: '2 CH₃CHO —(dil. NaOH)→ CH₃−CH(OH)−CH₂−CHO —(Δ)→ CH₃CH=CHCHO', note: 'STRICTLY requires ≥ 1 α-Hydrogen! β-hydroxy aldehyde dehydrates on warming.' },
  { cat: 'Carbonyl', name: 'Cannizzaro Disproportionation', eq: '2 HCHO + conc. NaOH → CH₃OH (Reduced) + HCOONa (Oxidised)', note: 'For aldehydes WITHOUT α-H (HCHO, PhCHO, CCl₃CHO). Uses 50% conc. Alkali!' },
  { cat: 'Carbonyl', name: 'Clemmensen vs Wolff-Kishner', eq: 'C=O —(Zn−Hg/conc.HCl)→ CH₂  |  C=O —(N₂H₄, KOH/ethylene glycol, Δ)→ CH₂', note: 'Replaces carbonyl >C=O completely with methylene −CH₂− (choose acid or base medium carefully!).' },
  { cat: 'Acid & Halide', name: 'HVZ (Hell-Volhard-Zelinsky)', eq: 'R−CH₂−COOH —(X₂ / Red P, H₂O)→ R−CH(X)−COOH (X = Cl, Br)', note: 'Selective halogenation ONLY at the α-carbon next to −COOH (Formic acid fails!).' },
  { cat: 'Aromatic / Phenol', name: 'Reimer-Tiemann & Kolbe', eq: 'Phenol + CHCl₃/aq.NaOH → Salicylaldehyde (o-OH PhCHO)  |  + CO₂/400K → Salicylic Acid', note: 'Reimer-Tiemann intermediate is electrophilic dichlorocarbene (:CCl₂).' },
  { cat: 'Aromatic / Phenol', name: 'Etard & Gattermann-Koch', eq: 'Ph−CH₃ —(CrO₂Cl₂/CS₂, H⁺)→ Ph−CHO  |  C₆H₆ + CO + HCl —(AlCl₃/CuCl)→ Ph−CHO', note: 'Two signature board routes to Benzaldehyde cleanly.' },
  { cat: 'Amine / Diazonium', name: 'Sandmeyer & Gattermann', eq: 'Ar−N₂⁺Cl⁻ + CuCl/HCl → Ar−Cl + N₂↑  (or CuCN/KCN → Ar−CN)', note: 'Gateway from Aniline into Haloarenes, Nitriles, Phenol, Benzoic Acid & Azo Dyes.' },
  { cat: 'Amine / Diazonium', name: 'Gabriel Phthalimide & Carbylamine', eq: 'Gabriel: pure 1° Aliphatic R−NH₂  |  Carbylamine (R−NH₂ + CHCl₃/alc.KOH) → foul R−NC', note: 'ONLY 1° Amines (both aliphatic & aromatic) pass Carbylamine Isocyanide foul smell test!' },
]

export const DISTINGUISH_TESTS = [
  { pair: '1°, 2°, 3° Alcohols', reagent: 'Lucas (conc. HCl + anhy. ZnCl₂)', result: '3° immediate cloudiness · 2° cloudy in ~5 min · 1° zero turbidity at RT.' },
  { pair: 'Aldehyde vs Ketone', reagent: 'Tollens [Ag(NH₃)₂]⁺ & Fehling (Cu²⁺)', result: 'Aldehydes give Silver Mirror with Tollens; Aliphatic Aldehydes ONLY reduce Fehling (Benzaldehyde refuses Fehling!). Ketones fail both.' },
  { pair: 'CH₃CO− / CH₃CH(OH)− Group', reagent: 'Iodoform Test (I₂ + NaOH, Δ)', result: 'Ethanol, Ethanal, Propan-2-ol, Propanone & Acetophenone give bright YELLOW CHI₃ ppt; Methanol & Pentan-3-one do not!' },
  { pair: '1°, 2°, 3° Amines', reagent: 'Hinsberg Reagent (PhSO₂Cl + KOH)', result: '1° Sulfonamide dissolves in KOH · 2° insoluble in KOH · 3° NO reaction.' },
  { pair: 'Aniline vs N-Methylaniline', reagent: 'Carbylamine (CHCl₃ + alc. KOH, Δ)', result: 'Aniline (1°) releases pungent/foul Phenyl Isocyanide smell; 2° N-methylaniline does not!' },
  { pair: 'Phenol vs Benzoic Acid', reagent: 'NaHCO₃ (aq.) & Neutral FeCl₃', result: 'Benzoic Acid gives brisk CO₂ fizz with NaHCO₃; Phenol skips NaHCO₃ but turns VIOLET complex with FeCl₃!' },
  { pair: 'Ethanol vs Ethanoic Acid', reagent: 'NaHCO₃ + Blue Litmus (Class 10)', result: 'Ethanoic acid turns litmus red & bubbles CO₂ with baking soda; Ethanol is neutral.' },
  { pair: 'Chlorobenzene vs Benzyl Chloride', reagent: 'Warm aq. KOH → HNO₃ + AgNO₃', result: 'Benzyl chloride reacts fast giving white AgCl ppt; Chlorobenzene C−Cl double-bond resonance resists hydrolysis!' },
]
