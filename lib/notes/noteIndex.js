/* ─── LIGHTWEIGHT SYLLABUS TABLE OF CONTENTS (ZERO SOLUTIONS OR FULL BODY) ───
   Used so visitors see the breadth of the 48 Class 10-12 PCMB curriculum (locked)
   and Admin selects permissions cleanly without exposing full notes in public bundles. */

export const NOTE_CLASSES = ['Class 10', 'Class 11', 'Class 12']
export const NOTE_SUBJECTS = ['Physics', 'Chemistry', 'Maths', 'Biology']
export const NOTE_STREAMS = ['PCMB', 'PCM', 'PCB']

export function streamAllowsSubject(stream = 'PCMB', subject = '') {
  const s = String(stream || 'PCMB').toUpperCase()
  if (s === 'PCM') return subject !== 'Biology'
  if (s === 'PCB') return subject !== 'Maths'
  return true
}

export function noteEnhancementOf(note) {
  if (!note) return null
  if (
    note.analogy ||
    note.quiz ||
    note.labId ||
    note.story ||
    note.mnemonic ||
    (note.flashcards && note.flashcards.length) ||
    (note.mistakes && note.mistakes.length) ||
    (note.practice && note.practice.length)
  ) {
    return {
      analogy: note.analogy || '',
      labId: note.labId || '',
      quiz: note.quiz || null,
      story: note.story || '',
      mnemonic: note.mnemonic || '',
      flashcards: Array.isArray(note.flashcards) ? note.flashcards : [],
      mistakes: Array.isArray(note.mistakes) ? note.mistakes : [],
      practice: Array.isArray(note.practice) ? note.practice : [],
    }
  }
  return null
}

export const NOTE_CATALOG_INDEX = [
  // Class 10 (16)
  { id: 'c10-phy-light', klass: 'Class 10', subject: 'Physics', chapter: 'Light: Reflection & Refraction', subtitle: 'Mirror & Lens Formula, Snell’s Law & Power' },
  { id: 'c10-phy-eye', klass: 'Class 10', subject: 'Physics', chapter: 'Human Eye & Colourful World', subtitle: 'Myopia, Hypermetropia, Prism & Scattering' },
  { id: 'c10-phy-electricity', klass: 'Class 10', subject: 'Physics', chapter: 'Electricity: Ohm’s Law, Combinations & Heating', subtitle: 'Series/Parallel Bulbs, Wire Stretch & kWh' },
  { id: 'c10-phy-magnetism', klass: 'Class 10', subject: 'Physics', chapter: 'Magnetic Effects of Electric Current', subtitle: 'Solenoid, Fleming Rules & Domestic Fuse' },
  { id: 'c10-chem-reactions', klass: 'Class 10', subject: 'Chemistry', chapter: 'Chemical Reactions & Equations', subtitle: 'Redox Agents, Decomposition Colours & Corrosion' },
  { id: 'c10-chem-acids', klass: 'Class 10', subject: 'Chemistry', chapter: 'Acids, Bases, pH Scale & All 5 Salts', subtitle: 'Chlor-Alkali, Bleaching Powder, Soda & PoP' },
  { id: 'c10-chem-metals', klass: 'Class 10', subject: 'Chemistry', chapter: 'Metals, Non-Metals & Metallurgy', subtitle: 'Roasting/Calcination, Thermite & Aqua Regia' },
  { id: 'c10-chem-carbon', klass: 'Class 10', subject: 'Chemistry', chapter: 'Carbon & Its Compounds', subtitle: 'Isomers, Esterification, Saponification & Micelles' },
  { id: 'c10-math-numpoly', klass: 'Class 10', subject: 'Maths', chapter: 'Real Numbers & Polynomials', subtitle: 'FTA Proofs, HCF×LCM & Quadratic Zeroes' },
  { id: 'c10-math-eqns', klass: 'Class 10', subject: 'Maths', chapter: 'Linear Pairs & Quadratic Equations', subtitle: 'Consistency Lines, Discriminant & Word Problems' },
  { id: 'c10-math-geom', klass: 'Class 10', subject: 'Maths', chapter: 'Triangles (BPT), Circles & Coordinate Geometry', subtitle: 'Thales Proof, Tangents & Section Formula' },
  { id: 'c10-math-trigap', klass: 'Class 10', subject: 'Maths', chapter: 'Trigonometry, AP, Mensuration & Probability', subtitle: 'Identities, Combined Solids & Cards/Dice' },
  { id: 'c10-bio-life', klass: 'Class 10', subject: 'Biology', chapter: 'Life Processes: Nutrition, Heart, Lungs & Nephron', subtitle: 'Digestive Enzymes, Double Circulation & Urine' },
  { id: 'c10-bio-control', klass: 'Class 10', subject: 'Biology', chapter: 'Control & Coordination (Brain, Synapse & Hormones)', subtitle: 'Reflex Arc, Tropisms & Endocrine Glands' },
  { id: 'c10-bio-repro', klass: 'Class 10', subject: 'Biology', chapter: 'How Do Organisms Reproduce?', subtitle: 'Asexual Modes, Flower Pollination & Contraception' },
  { id: 'c10-bio-heredity', klass: 'Class 10', subject: 'Biology', chapter: 'Heredity & Our Environment', subtitle: 'Mendel Crosses, Sex Determination & 10% Law' },

  // Class 11 (16)
  { id: 'c11-phy-kinematics', klass: 'Class 11', subject: 'Physics', chapter: 'Vectors, Relative Motion & Projectile Motion', subtitle: 'Units, River-Boat & 2D Trajectory Formulae' },
  { id: 'c11-phy-laws', klass: 'Class 11', subject: 'Physics', chapter: 'Newton’s Laws, Pulleys & Friction (FBD Mastery)', subtitle: 'Atwood Pulleys, Pseudo Force & Banking' },
  { id: 'c11-phy-wep', klass: 'Class 11', subject: 'Physics', chapter: 'Work, Energy, Power & Elastic Collisions', subtitle: 'Vertical Loop Speeds, Spring Energy & Restitution e' },
  { id: 'c11-phy-rotgrav', klass: 'Class 11', subject: 'Physics', chapter: 'Rotation, Gravitation, Properties & SHM/Thermo', subtitle: 'Rolling Race, Escape Velocity & Carnot' },
  { id: 'c11-chem-moleatom', klass: 'Class 11', subject: 'Chemistry', chapter: 'Mole Concept, Stoichiometry & Atomic Structure', subtitle: 'Limiting Reagent, Bohr Energy & Quantum Nodes' },
  { id: 'c11-chem-bonding', klass: 'Class 11', subject: 'Chemistry', chapter: 'Chemical Bonding: VSEPR, Hybridisation & MOT', subtitle: 'Steric Rule, Fajans & Paramagnetic MOT Order' },
  { id: 'c11-chem-thermo', klass: 'Class 11', subject: 'Chemistry', chapter: 'Thermodynamics, Equilibrium & Ionic pH', subtitle: 'Gibbs ΔG, Le Chatelier, Buffers & K_sp' },
  { id: 'c11-chem-goc', klass: 'Class 11', subject: 'Chemistry', chapter: 'GOC Foundation: Inductive, Resonance, Hyperconjugation & Intermediates', subtitle: 'IUPAC Priority, Isomers, Carbocations & Acid-Base Strength' },
  { id: 'c11-chem-hydrocarbons', klass: 'Class 11', subject: 'Chemistry', chapter: 'Hydrocarbons: Alkanes, Alkenes, Alkynes & Benzene', subtitle: 'Wurtz, Markovnikov, Peroxide, Ozonolysis & EAS Directing' },
  { id: 'c11-math-setscomp', klass: 'Class 11', subject: 'Maths', chapter: 'Sets, Relations, Functions & Complex Numbers', subtitle: 'Domain/Range, Argand Plane & Cube Roots ω' },
  { id: 'c11-math-trigpc', klass: 'Class 11', subject: 'Maths', chapter: 'Trigonometry, Permutations & Binomial Theorem', subtitle: 'Bounded Expressions, Circular P&C & General Term' },
  { id: 'c11-math-conics', klass: 'Class 11', subject: 'Maths', chapter: 'Straight Lines, Circles & Conic Sections', subtitle: 'Reflections, Ellipse & Hyperbola Eccentricities' },
  { id: 'c11-math-calcprob', klass: 'Class 11', subject: 'Maths', chapter: 'Limits, Derivatives, Statistics & Probability', subtitle: 'Standard Limits, Quotient Rule & Variance σ²' },
  { id: 'c11-bio-diversity', klass: 'Class 11', subject: 'Biology', chapter: 'Biological Classification, Plant & Animal Kingdom', subtitle: '5-Kingdom Traits, Algae Pigments & Phyla' },
  { id: 'c11-bio-biomol', klass: 'Class 11', subject: 'Biology', chapter: 'Biomolecules, Enzymes & Cell Cycle Division', subtitle: 'RuBisCO, Enzymes & Meiosis Prophase-I (L-Z-P-D-D)' },
  { id: 'c11-bio-plantphys', klass: 'Class 11', subject: 'Biology', chapter: 'Plant Physiology: Photosynthesis, Respiration & PGRs', subtitle: 'Z-Scheme, C₃ vs C₄ Kranz & PGR Applications' },
  { id: 'c11-bio-humanphys', klass: 'Class 11', subject: 'Biology', chapter: 'Human Physiology: Breathing, Heart, Kidney & Neural', subtitle: 'Bohr Curve, Cardiac Output, Loop of Henle & Sarcomere' },

  // Class 12 (16)
  { id: 'c12-phy-electrostatics', klass: 'Class 12', subject: 'Physics', chapter: 'Electrostatics & Capacitors', subtitle: 'Gauss Applications, Equipotentials & Dielectrics' },
  { id: 'c12-phy-electricity', klass: 'Class 12', subject: 'Physics', chapter: 'Current Electricity & Kirchhoff Circuits', subtitle: 'Drift Velocity, Meter Bridge & Max Power Transfer' },
  { id: 'c12-phy-magnetism-ac', klass: 'Class 12', subject: 'Physics', chapter: 'Magnetism, EMI, AC Circuits & EM Waves', subtitle: 'Galvanometer Shunts, Lenz Law & LCR Resonance' },
  { id: 'c12-phy-optics-modern', klass: 'Class 12', subject: 'Physics', chapter: 'Ray/Wave Optics & Modern Physics (Semiconductors)', subtitle: 'Lens Maker, YDSE, Photoelectric & Rectifiers' },
  { id: 'c12-chem-solnelec', klass: 'Class 12', subject: 'Chemistry', chapter: 'Solutions & Electrochemistry', subtitle: 'Azeotropes, Colligative i & Nernst 298 K' },
  { id: 'c12-chem-kincoord', klass: 'Class 12', subject: 'Chemistry', chapter: 'Chemical Kinetics, d-f Block & Coordination', subtitle: '1st-Order t½, Lanthanoid Contraction & CFT Splitting' },
  { id: 'c12-chem-org1', klass: 'Class 12', subject: 'Chemistry', chapter: 'Haloalkanes, Alcohols, Phenols & Carbonyls', subtitle: 'SN1/SN2 Inversion, Williamson, Reimer-Tiemann, Aldol & Unknown A/B/C' },
  { id: 'c12-chem-org2', klass: 'Class 12', subject: 'Chemistry', chapter: 'Amines, Diazonium Salts & Biomolecules', subtitle: 'Aqueous Basicity Clash, Hinsberg, Diazonium & Glucose/DNA' },
  { id: 'c12-chem-org-roadmap', klass: 'Class 12', subject: 'Chemistry', chapter: 'Entire Organic Chemistry Master Road-Map (Compound-to-All)', subtitle: '+1C/−1C Ladders, Ring Directing & Unknown Cracking' },
  { id: 'c12-math-relmat', klass: 'Class 12', subject: 'Maths', chapter: 'Relations, Functions, Matrices & Determinants', subtitle: 'Equivalence Proofs, Symmetric Decomp & AX=B' },
  { id: 'c12-math-diff', klass: 'Class 12', subject: 'Maths', chapter: 'Continuity, Differentiability & Applications (AOD)', subtitle: 'Corner Check, Logarithmic & Maxima/Minima' },
  { id: 'c12-math-intde', klass: 'Class 12', subject: 'Maths', chapter: 'Integrals, Areas & Differential Equations', subtitle: 'King’s Property, ILATE, Bounded Areas & Linear DE' },
  { id: 'c12-math-vecprob', klass: 'Class 12', subject: 'Maths', chapter: 'Vectors, 3D Lines, LPP & Bayes’ Probability', subtitle: 'Skew Distance, Reflections, LPP & Bayes' },
  { id: 'c12-bio-repro', klass: 'Class 12', subject: 'Biology', chapter: 'Flower & Human Reproduction + Health', subtitle: 'Embryo Sac 7-Cell, LH Surge & ART Procedures' },
  { id: 'c12-bio-genetics', klass: 'Class 12', subject: 'Biology', chapter: 'Inheritance Genetics & Molecular Basis (DNA/Lac)', subtitle: 'Chromosomes, Forks, Genetic Code & Lac Operon' },
  { id: 'c12-bio-health', klass: 'Class 12', subject: 'Biology', chapter: 'Human Health, Immunity & Microbes in Welfare', subtitle: 'Plasmodium, HIV, Ig Classes, Statins & BOD' },
  { id: 'c12-bio-biotecheco', klass: 'Class 12', subject: 'Biology', chapter: 'Biotechnology (rDNA/PCR) & Ecology Mastery', subtitle: 'EcoRI, Gel, Bt-Cotton, Logistic & Energy Pyramids' },
]
