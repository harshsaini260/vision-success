'use client'

/* ─── HAND-SKETCHED FOUNTAIN-PEN SVG DIAGRAMS ───
   Drawn in royal blue ink (#1B3B82), crimson highlight ink (#B8322E),
   and subtle pencil labels directly onto cream ruled notebook paper. */

const INK = '#1B3B82'
const RED = '#B8322E'
const GRN = '#1E6F4E'
const PENCIL = '#5A6778'

const SVGS = {
  'mirror-lens': (
    <>
      <line x1="20" y1="88" x2="300" y2="88" stroke={PENCIL} strokeWidth="1.2" strokeDasharray="4 4" />
      <path d="M 248 24 Q 272 88 248 152" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 254 34 L 261 29 M 257 52 L 264 47 M 259 72 L 266 67 M 259 102 L 266 97 M 257 122 L 264 117 M 254 142 L 261 137" stroke={PENCIL} strokeWidth="1.3" />
      <circle cx="118" cy="88" r="2.6" fill={INK} /><text x="114" y="102" fontSize="10" fill={INK} fontWeight="700">C</text>
      <circle cx="186" cy="88" r="2.6" fill={RED} /><text x="183" y="102" fontSize="10" fill={RED} fontWeight="700">F</text>
      <text x="264" y="92" fontSize="10" fill={INK} fontWeight="700">P</text>
      {/* Object beyond C */}
      <line x1="68" y1="88" x2="68" y2="44" stroke={INK} strokeWidth="2.4" />
      <polygon points="68,40 64,48 72,48" fill={INK} />
      <text x="58" y="34" fontSize="9.5" fill={INK}>Obj (h₀)</text>
      {/* Parallel ray -> through F */}
      <path d="M 68 44 L 254 44 L 130 124" stroke={RED} strokeWidth="1.7" fill="none" />
      {/* Ray through F -> parallel */}
      <path d="M 68 44 L 255 112 L 122 112" stroke={GRN} strokeWidth="1.7" fill="none" />
      {/* Inverted real image between C & F */}
      <line x1="149" y1="88" x2="149" y2="112" stroke={RED} strokeWidth="2.4" />
      <polygon points="149,117 145,109 153,109" fill={RED} />
      <text x="136" y="130" fontSize="9" fill={RED} fontWeight="700">Real &amp; Inverted</text>
    </>
  ),
  circuit: (
    <>
      <rect x="46" y="34" width="228" height="106" rx="4" stroke={INK} strokeWidth="2" fill="none" />
      {/* Battery bottom */}
      <rect x="136" y="130" width="48" height="18" fill="#FDF9EC" />
      <line x1="146" y1="126" x2="146" y2="152" stroke={INK} strokeWidth="3" />
      <line x1="156" y1="132" x2="156" y2="146" stroke={RED} strokeWidth="2" />
      <line x1="166" y1="126" x2="166" y2="152" stroke={INK} strokeWidth="3" />
      <line x1="176" y1="132" x2="176" y2="146" stroke={RED} strokeWidth="2" />
      <text x="148" y="166" fontSize="10" fill={INK} fontWeight="700">+  V  −</text>
      {/* Zigzag Resistors */}
      <rect x="86" y="24" width="54" height="18" fill="#FDF9EC" />
      <polyline points="88,34 95,26 103,42 111,26 119,42 127,26 135,42 140,34" stroke={RED} strokeWidth="2" fill="none" />
      <text x="108" y="20" fontSize="9.5" fill={RED} fontWeight="700">R₁</text>
      <rect x="176" y="24" width="54" height="18" fill="#FDF9EC" />
      <polyline points="178,34 185,26 193,42 201,26 209,42 217,26 225,42 230,34" stroke={RED} strokeWidth="2" fill="none" />
      <text x="198" y="20" fontSize="9.5" fill={RED} fontWeight="700">R₂</text>
      {/* Ammeter & Current I */}
      <circle cx="46" cy="86" r="13" fill="#FDF9EC" stroke={GRN} strokeWidth="2" />
      <text x="41" y="90" fontSize="11" fill={GRN} fontWeight="700">A</text>
      <path d="M 60 34 L 78 34" stroke={RED} strokeWidth="2.5" markerEnd="url(#arrowR)" />
      <text x="58" y="52" fontSize="9.5" fill={INK} fontWeight="700">I = V / R_eq</text>
      {/* Voltmeter parallel across R2 */}
      <path d="M 174 34 L 174 74 L 234 74 L 234 34" stroke={PENCIL} strokeWidth="1.5" fill="none" />
      <circle cx="204" cy="74" r="12" fill="#FDF9EC" stroke={INK} strokeWidth="2" />
      <text x="199" y="78" fontSize="11" fill={INK} fontWeight="700">V</text>
    </>
  ),
  carbon: (
    <>
      <circle cx="100" cy="86" r="16" fill="#FDF9EC" stroke={INK} strokeWidth="2.2" />
      <text x="95" y="90" fontSize="12" fill={INK} fontWeight="700">C</text>
      <line x1="100" y1="70" x2="100" y2="34" stroke={INK} strokeWidth="2" /><text x="95" y="26" fontSize="11" fill={RED} fontWeight="700">H</text>
      <line x1="100" y1="102" x2="100" y2="140" stroke={INK} strokeWidth="2" /><text x="95" y="154" fontSize="11" fill={RED} fontWeight="700">H</text>
      <line x1="84" y1="86" x2="48" y2="86" stroke={INK} strokeWidth="2" /><text x="33" y="90" fontSize="11" fill={RED} fontWeight="700">H</text>
      <line x1="116" y1="86" x2="162" y2="86" stroke={INK} strokeWidth="2" />
      <circle cx="178" cy="86" r="16" fill="#FDF9EC" stroke={INK} strokeWidth="2.2" />
      <text x="173" y="90" fontSize="12" fill={INK} fontWeight="700">C</text>
      <line x1="178" y1="70" x2="178" y2="34" stroke={INK} strokeWidth="2" /><text x="173" y="26" fontSize="11" fill={RED} fontWeight="700">H</text>
      <line x1="178" y1="102" x2="178" y2="140" stroke={INK} strokeWidth="2" /><text x="173" y="154" fontSize="11" fill={RED} fontWeight="700">H</text>
      <line x1="194" y1="86" x2="230" y2="86" stroke={GRN} strokeWidth="2.4" />
      <text x="234" y="90" fontSize="12" fill={GRN} fontWeight="700">-OH (Ethanol)</text>
      <text x="22" y="168" fontSize="9.5" fill={PENCIL}>sp³ Tetrahedral (109.5°) · Catenation</text>
    </>
  ),
  'trig-height': (
    <>
      <polygon points="56,144 248,144 248,38" fill="rgba(27,59,130,0.06)" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <polyline points="234,144 234,130 248,130" fill="none" stroke={PENCIL} strokeWidth="1.5" />
      <path d="M 94 144 A 38 38 0 0 0 88 126" fill="none" stroke={RED} strokeWidth="2" />
      <text x="99" y="135" fontSize="11" fill={RED} fontWeight="700">θ</text>
      <text x="255" y="94" fontSize="11" fill={INK} fontWeight="700">P (Height h)</text>
      <text x="130" y="160" fontSize="11" fill={INK} fontWeight="700">B (Base x)</text>
      <text x="115" y="78" fontSize="11" fill={GRN} fontWeight="700" transform="rotate(-29 115 78)">H (Hypotenuse)</text>
      <text x="24" y="34" fontSize="10" fill={RED} fontWeight="700">sin²θ + cos²θ = 1</text>
      <text x="24" y="50" fontSize="10" fill={INK}>tan θ = h / x</text>
    </>
  ),
  heart: (
    <>
      <path d="M 160 44 C 110 18 76 62 92 106 C 104 136 138 152 160 156 C 182 152 216 136 228 106 C 244 62 210 18 160 44 Z" fill="rgba(184,50,46,0.05)" stroke={RED} strokeWidth="2.2" />
      <line x1="160" y1="44" x2="160" y2="155" stroke={INK} strokeWidth="2.2" />
      <line x1="88" y1="92" x2="232" y2="92" stroke={INK} strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="110" y="76" fontSize="11" fill={INK} fontWeight="700">RA</text>
      <text x="112" y="122" fontSize="11" fill={INK} fontWeight="700">RV</text>
      <text x="190" y="76" fontSize="11" fill={RED} fontWeight="700">LA</text>
      <text x="190" y="122" fontSize="11" fill={RED} fontWeight="700">LV (Thick)</text>
      <text x="14" y="70" fontSize="9" fill={PENCIL}>Deoxy Blood →</text>
      <text x="14" y="83" fontSize="9" fill={PENCIL}>Vena Cava</text>
      <text x="238" y="64" fontSize="9" fill={RED}>← Lungs O₂</text>
      <text x="238" y="132" fontSize="9" fill={RED}>→ Aorta (Body)</text>
    </>
  ),
  projectile: (
    <>
      <line x1="30" y1="142" x2="294" y2="142" stroke={INK} strokeWidth="2" />
      <line x1="30" y1="24" x2="30" y2="142" stroke={INK} strokeWidth="1.8" />
      <path d="M 30 142 Q 154 8 278 142" stroke={RED} strokeWidth="2.5" fill="none" />
      <line x1="30" y1="142" x2="96" y2="74" stroke={GRN} strokeWidth="2.2" />
      <polygon points="98,72 89,75 95,81" fill={GRN} />
      <text x="88" y="66" fontSize="10" fill={GRN} fontWeight="700">u</text>
      <path d="M 60 142 A 30 30 0 0 0 52 120" fill="none" stroke={INK} strokeWidth="1.6" />
      <text x="64" y="133" fontSize="10" fill={INK}>θ</text>
      {/* Peak vector & Hmax */}
      <line x1="154" y1="75" x2="154" y2="142" stroke={PENCIL} strokeWidth="1.4" strokeDasharray="4 3" />
      <line x1="154" y1="75" x2="196" y2="75" stroke={INK} strokeWidth="2" />
      <text x="160" y="67" fontSize="9.5" fill={INK} fontWeight="700">vₓ = u cosθ (vy = 0)</text>
      <text x="118" y="114" fontSize="9.5" fill={RED} fontWeight="700">H_max</text>
      <text x="135" y="158" fontSize="10" fill={INK} fontWeight="700">Range R = u² sin2θ / g</text>
    </>
  ),
  'incline-rot': (
    <>
      <polygon points="44,142 268,142 268,46" fill="rgba(27,59,130,0.06)" stroke={INK} strokeWidth="2.2" />
      <path d="M 88 142 A 44 44 0 0 0 82 125" fill="none" stroke={RED} strokeWidth="1.8" />
      <text x="93" y="135" fontSize="10" fill={RED} fontWeight="700">θ</text>
      {/* Rolling body */}
      <circle cx="176" cy="64" r="19" fill="#FDF9EC" stroke={INK} strokeWidth="2.2" />
      <circle cx="176" cy="64" r="3" fill={RED} />
      {/* Force vectors */}
      <line x1="176" y1="64" x2="176" y2="124" stroke={RED} strokeWidth="2" />
      <text x="180" y="118" fontSize="9.5" fill={RED} fontWeight="700">mg</text>
      <line x1="176" y1="64" x2="132" y2="83" stroke={GRN} strokeWidth="2" />
      <text x="86" y="78" fontSize="9" fill={GRN} fontWeight="700">mg sinθ</text>
      <line x1="168" y1="81" x2="196" y2="69" stroke={INK} strokeWidth="1.8" />
      <text x="200" y="68" fontSize="9" fill={INK}>f_s (no slip)</text>
      <text x="18" y="28" fontSize="9.5" fill={INK} fontWeight="700">a = g sinθ / (1 + k²/R²)</text>
    </>
  ),
  vsepr: (
    <>
      {/* sp3 Tetrahedral */}
      <circle cx="82" cy="84" r="11" fill="#FDF9EC" stroke={INK} strokeWidth="2" /><text x="78" y="88" fontSize="10" fill={INK} fontWeight="700">C</text>
      <line x1="82" y1="73" x2="82" y2="38" stroke={INK} strokeWidth="2" /><text x="77" y="32" fontSize="10" fill={RED}>X</text>
      <line x1="74" y1="92" x2="42" y2="116" stroke={INK} strokeWidth="2" /><text x="31" y="122" fontSize="10" fill={RED}>X</text>
      <line x1="90" y1="92" x2="118" y2="120" stroke={INK} strokeWidth="2.6" /><text x="121" y="126" fontSize="10" fill={RED}>X</text>
      <line x1="92" y1="84" x2="124" y2="78" stroke={PENCIL} strokeWidth="1.6" strokeDasharray="3 3" /><text x="127" y="82" fontSize="10" fill={PENCIL}>X</text>
      <text x="34" y="148" fontSize="9.5" fill={INK} fontWeight="700">sp³ Tetrahedral (109.5°)</text>
      {/* sp2 Trigonal */}
      <circle cx="232" cy="84" r="11" fill="#FDF9EC" stroke={GRN} strokeWidth="2" /><text x="228" y="88" fontSize="10" fill={GRN} fontWeight="700">B</text>
      <line x1="232" y1="73" x2="232" y2="38" stroke={GRN} strokeWidth="2" /><text x="227" y="32" fontSize="10" fill={RED}>F</text>
      <line x1="223" y1="91" x2="195" y2="114" stroke={GRN} strokeWidth="2" /><text x="184" y="122" fontSize="10" fill={RED}>F</text>
      <line x1="241" y1="91" x2="269" y2="114" stroke={GRN} strokeWidth="2" /><text x="272" y="122" fontSize="10" fill={RED}>F</text>
      <text x="186" y="148" fontSize="9.5" fill={GRN} fontWeight="700">sp² Trigonal (120°)</text>
    </>
  ),
  enthalpy: (
    <>
      <line x1="38" y1="22" x2="38" y2="142" stroke={INK} strokeWidth="2" />
      <line x1="38" y1="142" x2="288" y2="142" stroke={INK} strokeWidth="2" />
      <path d="M 46 76 C 100 76 112 28 148 28 C 186 28 202 118 272 118" stroke={RED} strokeWidth="2.5" fill="none" />
      <line x1="46" y1="76" x2="176" y2="76" stroke={PENCIL} strokeDasharray="3 3" />
      <line x1="148" y1="28" x2="148" y2="76" stroke={GRN} strokeWidth="1.8" />
      <text x="153" y="54" fontSize="9.5" fill={GRN} fontWeight="700">Eₐ (Activation)</text>
      <line x1="210" y1="76" x2="210" y2="118" stroke={INK} strokeWidth="1.8" />
      <text x="215" y="100" fontSize="9.5" fill={INK} fontWeight="700">ΔH &lt; 0 (Exo)</text>
      <text x="52" y="68" fontSize="9.5" fill={INK}>Reactants</text>
      <text x="224" y="131" fontSize="9.5" fill={RED}>Products</text>
      <text x="18" y="34" fontSize="9" fill={INK}>E</text>
    </>
  ),
  parabola: (
    <>
      <line x1="40" y1="88" x2="286" y2="88" stroke={INK} strokeWidth="1.6" />
      <line x1="118" y1="20" x2="118" y2="156" stroke={INK} strokeWidth="1.6" />
      {/* Directrix x = -a */}
      <line x1="76" y1="22" x2="76" y2="154" stroke={GRN} strokeWidth="2" strokeDasharray="4 3" />
      <text x="36" y="36" fontSize="9.5" fill={GRN} fontWeight="700">x = −a</text>
      {/* y^2 = 4ax */}
      <path d="M 244 26 Q 118 54 118 88 Q 118 122 244 150" stroke={RED} strokeWidth="2.5" fill="none" />
      {/* Focus S(a,0) & Latus Rectum */}
      <line x1="160" y1="45" x2="160" y2="131" stroke={PENCIL} strokeWidth="1.6" />
      <circle cx="160" cy="88" r="3.2" fill={RED} />
      <text x="164" y="82" fontSize="10" fill={RED} fontWeight="700">Focus S(a, 0)</text>
      <text x="190" y="42" fontSize="10" fill={INK} fontWeight="700">y² = 4ax · LR = 4a</text>
    </>
  ),
  'cell-cycle': (
    <>
      <circle cx="152" cy="88" r="54" fill="none" stroke={INK} strokeWidth="2.2" />
      <line x1="152" y1="34" x2="152" y2="88" stroke={PENCIL} strokeWidth="1.5" />
      <line x1="152" y1="88" x2="206" y2="88" stroke={PENCIL} strokeWidth="1.5" />
      <line x1="152" y1="88" x2="116" y2="128" stroke={PENCIL} strokeWidth="1.5" />
      <line x1="152" y1="88" x2="120" y2="45" stroke={RED} strokeWidth="2.2" />
      <text x="172" y="64" fontSize="11" fill={INK} fontWeight="700">G₁ (Growth)</text>
      <text x="164" y="116" fontSize="11" fill={GRN} fontWeight="700">S (DNA 2C→4C)</text>
      <text x="104" y="96" fontSize="11" fill={INK} fontWeight="700">G₂</text>
      <text x="123" y="47" fontSize="10.5" fill={RED} fontWeight="700">M</text>
      <text x="218" y="44" fontSize="9.5" fill={RED} fontWeight="700">PMAT (Mitosis)</text>
      <text x="218" y="60" fontSize="9" fill={PENCIL}>G₀ = Quiescent</text>
    </>
  ),
  electrostatics: (
    <>
      {/* Gaussian surface + Dipole lines */}
      <circle cx="88" cy="86" r="46" fill="rgba(27,59,130,0.05)" stroke={GRN} strokeWidth="1.8" strokeDasharray="5 4" />
      <circle cx="88" cy="86" r="10" fill={RED} /><text x="82" y="90" fontSize="11" fill="#fff" fontWeight="700">+q</text>
      <path d="M 88 76 L 88 30 M 88 96 L 88 142 M 78 86 L 32 86 M 98 86 L 144 86" stroke={INK} strokeWidth="1.6" />
      <text x="34" y="25" fontSize="9.5" fill={GRN} fontWeight="700">Φ = q_in / ε₀</text>
      {/* Capacitor */}
      <line x1="196" y1="42" x2="196" y2="132" stroke={INK} strokeWidth="3.5" />
      <line x1="252" y1="42" x2="252" y2="132" stroke={INK} strokeWidth="3.5" />
      <rect x="208" y="48" width="32" height="78" fill="rgba(229,193,88,0.28)" stroke={RED} strokeWidth="1.4" />
      <text x="218" y="92" fontSize="12" fill={RED} fontWeight="700">K</text>
      <text x="184" y="150" fontSize="9.5" fill={INK} fontWeight="700">C = Kε₀A / d</text>
    </>
  ),
  wheatstone: (
    <>
      <polygon points="154,28 242,88 154,148 66,88" fill="none" stroke={INK} strokeWidth="2.2" />
      <line x1="154" y1="28" x2="154" y2="148" stroke={RED} strokeWidth="2" />
      <circle cx="154" cy="88" r="13" fill="#FDF9EC" stroke={RED} strokeWidth="2" />
      <text x="149" y="92" fontSize="11" fill={RED} fontWeight="700">G</text>
      <text x="95" y="52" fontSize="11" fill={INK} fontWeight="700">P</text>
      <text x="206" y="52" fontSize="11" fill={INK} fontWeight="700">Q</text>
      <text x="95" y="132" fontSize="11" fill={INK} fontWeight="700">R</text>
      <text x="206" y="132" fontSize="11" fill={INK} fontWeight="700">S</text>
      <text x="18" y="34" fontSize="9.5" fill={GRN} fontWeight="700">Ig = 0 ⇔ P/Q = R/S</text>
    </>
  ),
  'prism-ydse': (
    <>
      <polygon points="48,136 106,36 164,136" fill="rgba(27,59,130,0.06)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <polyline points="20,104 75,88 135,88 184,116" stroke={RED} strokeWidth="2.2" fill="none" />
      <text x="102" y="56" fontSize="10" fill={INK} fontWeight="700">A</text>
      <text x="36" y="154" fontSize="9.5" fill={RED} fontWeight="700">δ = i + e − A</text>
      {/* YDSE slits */}
      <line x1="224" y1="30" x2="224" y2="62" stroke={INK} strokeWidth="3" />
      <line x1="224" y1="74" x2="224" y2="104" stroke={INK} strokeWidth="3" />
      <line x1="224" y1="116" x2="224" y2="146" stroke={INK} strokeWidth="3" />
      <line x1="296" y1="30" x2="296" y2="146" stroke={INK} strokeWidth="2.4" />
      <line x1="224" y1="68" x2="296" y2="76" stroke={GRN} strokeWidth="1.5" />
      <line x1="224" y1="110" x2="296" y2="76" stroke={GRN} strokeWidth="1.5" />
      <text x="234" y="160" fontSize="9.5" fill={INK} fontWeight="700">β = λD / d</text>
    </>
  ),
  galvanic: (
    <>
      <rect x="44" y="58" width="76" height="86" fill="none" stroke={INK} strokeWidth="2" />
      <rect x="192" y="58" width="76" height="86" fill="none" stroke={INK} strokeWidth="2" />
      <rect x="66" y="42" width="12" height="82" fill="rgba(27,59,130,0.2)" stroke={INK} strokeWidth="1.8" />
      <rect x="234" y="42" width="12" height="82" fill="rgba(184,50,46,0.2)" stroke={RED} strokeWidth="1.8" />
      {/* Salt bridge */}
      <path d="M 102 104 L 102 42 L 210 42 L 210 104" stroke={GRN} strokeWidth="7" fill="none" strokeOpacity="0.28" />
      <path d="M 102 104 L 102 42 L 210 42 L 210 104" stroke={GRN} strokeWidth="1.6" fill="none" />
      {/* Wire & e- */}
      <polyline points="72,42 72,22 240,22 240,42" stroke={RED} strokeWidth="2" fill="none" />
      <text x="126" y="18" fontSize="9.5" fill={RED} fontWeight="700">e⁻ flow (Anode → Cathode)</text>
      <text x="46" y="158" fontSize="9.5" fill={INK} fontWeight="700">Zn Anode (−)</text>
      <text x="196" y="158" fontSize="9.5" fill={RED} fontWeight="700">Cu Cathode (+)</text>
    </>
  ),
  'organic-arrows': (
    <>
      <text x="26" y="88" fontSize="13" fill={INK} fontWeight="700">R−CH₂−C=O</text>
      <text x="90" y="106" fontSize="12" fill={INK} fontWeight="700">| H</text>
      <text x="142" y="88" fontSize="11" fill={GRN} fontWeight="700">+ dil. NaOH →</text>
      <path d="M 152 72 Q 124 46 102 68" stroke={RED} strokeWidth="2" fill="none" />
      <polygon points="101,71 107,65 100,63" fill={RED} />
      <text x="218" y="82" fontSize="11" fill={RED} fontWeight="700">β-Hydroxy</text>
      <text x="218" y="96" fontSize="11" fill={RED} fontWeight="700">Aldehyde (Aldol)</text>
      <text x="26" y="144" fontSize="9.5" fill={PENCIL}>Requires ≥1 α-H! (No α-H → Cannizzaro Δ)</text>
    </>
  ),
  'vectors-3d': (
    <>
      <line x1="76" y1="112" x2="76" y2="28" stroke={INK} strokeWidth="2" /><text x="72" y="22" fontSize="10" fill={INK}>Z</text>
      <line x1="76" y1="112" x2="158" y2="112" stroke={INK} strokeWidth="2" /><text x="162" y="116" fontSize="10" fill={INK}>Y</text>
      <line x1="76" y1="112" x2="32" y2="148" stroke={INK} strokeWidth="2" /><text x="20" y="154" fontSize="10" fill={INK}>X</text>
      {/* Skew lines */}
      <line x1="176" y1="44" x2="294" y2="66" stroke={RED} strokeWidth="2.2" />
      <line x1="176" y1="132" x2="294" y2="108" stroke={GRN} strokeWidth="2.2" />
      <line x1="236" y1="55" x2="236" y2="120" stroke={INK} strokeWidth="2" strokeDasharray="3 3" />
      <text x="242" y="92" fontSize="10" fill={INK} fontWeight="700">SD</text>
      <text x="150" y="156" fontSize="9.5" fill={RED} fontWeight="700">d = |(a₂−a₁)·(b₁×b₂)| / |b₁×b₂|</text>
    </>
  ),
  matrices: (
    <>
      <path d="M 52 44 L 44 44 L 44 116 L 52 116" stroke={INK} strokeWidth="2.2" fill="none" />
      <path d="M 118 44 L 126 44 L 126 116 L 118 116" stroke={INK} strokeWidth="2.2" fill="none" />
      <text x="62" y="72" fontSize="13" fill={INK} fontWeight="700">a₁  b₁</text>
      <text x="62" y="102" fontSize="13" fill={INK} fontWeight="700">a₂  b₂</text>
      <text x="138" y="86" fontSize="13" fill={RED} fontWeight="700">· X = B  ⇒  X = A⁻¹B</text>
      <text x="42" y="146" fontSize="10" fill={GRN} fontWeight="700">A⁻¹ = adj(A) / |A|   (|A| ≠ 0 Unique Soln)</text>
    </>
  ),
  'dna-fork': (
    <>
      <path d="M 38 78 L 140 78 L 266 36" stroke={INK} strokeWidth="2.6" fill="none" />
      <path d="M 38 100 L 140 100 L 266 142" stroke={INK} strokeWidth="2.6" fill="none" />
      {/* Leading strand continuous */}
      <path d="M 262 46 L 146 84" stroke={RED} strokeWidth="2.4" fill="none" />
      <polygon points="142,85 151,87 148,80" fill={RED} />
      <text x="172" y="42" fontSize="9.5" fill={RED} fontWeight="700">Leading (5′→3′)</text>
      {/* Lagging Okazaki fragments */}
      <line x1="154" y1="98" x2="188" y2="110" stroke={GRN} strokeWidth="2.4" />
      <line x1="198" y1="114" x2="232" y2="126" stroke={GRN} strokeWidth="2.4" />
      <text x="150" y="148" fontSize="9.5" fill={GRN} fontWeight="700">Lagging · Okazaki + Ligase</text>
      <circle cx="140" cy="89" r="10" fill="rgba(229,193,88,0.35)" stroke={RED} strokeWidth="1.6" />
      <text x="90" y="64" fontSize="9" fill={PENCIL}>Helicase</text>
    </>
  ),
  antibody: (
    <>
      {/* Heavy chains (H2) */}
      <polyline points="116,38 148,82 148,146" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
      <polyline points="204,38 172,82 172,146" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Light chains (L2) */}
      <line x1="94" y1="54" x2="128" y2="96" stroke={RED} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="226" y1="54" x2="192" y2="96" stroke={RED} strokeWidth="3.2" strokeLinecap="round" />
      {/* Disulfide bonds */}
      <line x1="148" y1="96" x2="172" y2="96" stroke={GRN} strokeWidth="2" strokeDasharray="2 2" />
      <line x1="148" y1="112" x2="172" y2="112" stroke={GRN} strokeWidth="2" strokeDasharray="2 2" />
      <text x="36" y="34" fontSize="9.5" fill={RED} fontWeight="700">Antigen-Binding Fab</text>
      <text x="218" y="34" fontSize="9.5" fill={INK} fontWeight="700">Light (L) + Heavy (H)</text>
      <text x="114" y="164" fontSize="10" fill={INK} fontWeight="700">H₂L₂ Structure · IgG / IgA / IgE</text>
    </>
  ),
  magnet: (
    <>
      <rect x="34" y="70" width="44" height="32" rx="3" fill="rgba(184,50,46,0.12)" stroke={RED} strokeWidth="2.2" />
      <rect x="78" y="70" width="44" height="32" rx="3" fill="rgba(27,59,130,0.12)" stroke={INK} strokeWidth="2.2" />
      <text x="50" y="90" fontSize="12" fill={RED} fontWeight="700">N</text>
      <text x="95" y="90" fontSize="12" fill={INK} fontWeight="700">S</text>
      <path d="M 56 70 C 56 32 100 32 100 70" stroke={INK} strokeWidth="1.8" fill="none" />
      <path d="M 56 102 C 56 140 100 140 100 102" stroke={INK} strokeWidth="1.8" fill="none" />
      <path d="M 122 86 L 154 86" stroke={PENCIL} strokeWidth="1.4" strokeDasharray="3 3" />
      {/* Solenoid */}
      <path d="M 184 72 C 192 50 202 50 206 72 C 210 94 218 94 222 72 C 226 50 234 50 238 72 C 242 94 250 94 254 72 C 258 50 266 50 270 72" stroke={RED} strokeWidth="2.2" fill="none" />
      <line x1="176" y1="72" x2="282" y2="72" stroke={GRN} strokeWidth="2" strokeDasharray="4 3" />
      <text x="182" y="114" fontSize="10" fill={INK} fontWeight="700">Solenoid B = μ₀ n I</text>
      <text x="182" y="130" fontSize="9.5" fill={GRN} fontWeight="700">Uniform Field Inside!</text>
      <text x="24" y="156" fontSize="9.5" fill={RED} fontWeight="700">Fleming Left (Force) · Right (Induced I)</text>
    </>
  ),
  acids: (
    <>
      <rect x="28" y="54" width="264" height="32" rx="8" fill="rgba(229,193,88,0.16)" stroke={INK} strokeWidth="2" />
      <rect x="28" y="54" width="110" height="32" rx="8" fill="rgba(184,50,46,0.22)" />
      <rect x="182" y="54" width="110" height="32" rx="8" fill="rgba(30,111,78,0.22)" />
      <text x="44" y="74" fontSize="11" fill={RED} fontWeight="700">pH 0–6 (H⁺)</text>
      <text x="148" y="74" fontSize="11" fill={INK} fontWeight="700">7</text>
      <text x="200" y="74" fontSize="11" fill={GRN} fontWeight="700">8–14 (OH⁻)</text>
      <text x="28" y="112" fontSize="10.5" fill={INK} fontWeight="700">Bleaching Powder: Ca(OCl)Cl · Plaster: CaSO₄·½H₂O</text>
      <text x="28" y="130" fontSize="10.5" fill={RED} fontWeight="700">Baking Soda: NaHCO₃ · Washing Soda: Na₂CO₃·10H₂O</text>
      <text x="28" y="150" fontSize="9.5" fill={GRN}>Neutralisation: Acid + Base → Salt + H₂O (Exothermic!)</text>
    </>
  ),
  synapse: (
    <>
      <circle cx="72" cy="86" r="24" fill="rgba(27,59,130,0.08)" stroke={INK} strokeWidth="2.2" />
      <circle cx="72" cy="86" r="7" fill={RED} />
      <line x1="42" y1="68" x2="54" y2="76" stroke={INK} strokeWidth="2" />
      <line x1="40" y1="90" x2="48" y2="88" stroke={INK} strokeWidth="2" />
      <line x1="96" y1="86" x2="188" y2="86" stroke={RED} strokeWidth="3.2" />
      <path d="M 188 70 Q 204 86 188 102" stroke={RED} strokeWidth="2.4" fill="none" />
      <path d="M 218 68 Q 202 86 218 104" stroke={GRN} strokeWidth="2.4" fill="none" />
      <circle cx="204" cy="80" r="2.2" fill={RED} /><circle cx="206" cy="92" r="2.2" fill={RED} />
      <text x="40" y="46" fontSize="10" fill={INK} fontWeight="700">Dendrite → Soma</text>
      <text x="116" y="76" fontSize="10" fill={RED} fontWeight="700">Axon (Impulse)</text>
      <text x="218" y="88" fontSize="10" fill={GRN} fontWeight="700">Synapse Gap</text>
      <text x="48" y="148" fontSize="9.5" fill={INK} fontWeight="700">Reflex Arc: Receptor → Sensory → Spinal Cord → Motor → Muscle</text>
    </>
  ),
  'flower-repro': (
    <>
      <circle cx="156" cy="92" r="22" fill="rgba(30,111,78,0.08)" stroke={GRN} strokeWidth="2.2" />
      <line x1="156" y1="36" x2="156" y2="70" stroke={GRN} strokeWidth="3" />
      <ellipse cx="156" cy="34" rx="14" ry="6" fill="rgba(184,50,46,0.2)" stroke={RED} strokeWidth="2" />
      <line x1="120" y1="48" x2="136" y2="96" stroke={INK} strokeWidth="2" />
      <ellipse cx="118" cy="44" rx="8" ry="5" fill="#FEF08A" stroke={RED} strokeWidth="1.6" />
      <line x1="192" y1="48" x2="176" y2="96" stroke={INK} strokeWidth="2" />
      <ellipse cx="194" cy="44" rx="8" ry="5" fill="#FEF08A" stroke={RED} strokeWidth="1.6" />
      <circle cx="156" cy="94" r="6" fill={RED} />
      <text x="180" y="34" fontSize="9.5" fill={RED} fontWeight="700">Stigma (Pollen Lands)</text>
      <text x="44" y="46" fontSize="9.5" fill={INK} fontWeight="700">Anther</text>
      <text x="186" y="102" fontSize="9.5" fill={GRN} fontWeight="700">Ovary → Fruit</text>
      <text x="46" y="146" fontSize="9.5" fill={INK} fontWeight="700">Double Fertilisation: Syngamy (2n) + Triple Fusion (PEN 3n)</text>
    </>
  ),
  'laws-fbd': (
    <>
      <line x1="34" y1="128" x2="286" y2="128" stroke={INK} strokeWidth="2" />
      <rect x="116" y="76" width="68" height="52" rx="4" fill="rgba(229,193,88,0.25)" stroke={INK} strokeWidth="2.4" />
      <text x="142" y="106" fontSize="13" fill={INK} fontWeight="700">m</text>
      <line x1="150" y1="76" x2="150" y2="30" stroke={GRN} strokeWidth="2.4" markerEnd="url(#arrowR)" />
      <text x="158" y="42" fontSize="10.5" fill={GRN} fontWeight="700">N (Normal)</text>
      <line x1="150" y1="128" x2="150" y2="162" stroke={RED} strokeWidth="2.4" />
      <text x="158" y="156" fontSize="10.5" fill={RED} fontWeight="700">mg</text>
      <line x1="184" y1="102" x2="250" y2="102" stroke={INK} strokeWidth="2.4" markerEnd="url(#arrowR)" />
      <text x="218" y="94" fontSize="10.5" fill={INK} fontWeight="700">F_ext</text>
      <line x1="116" y1="120" x2="64" y2="120" stroke={RED} strokeWidth="2.2" />
      <text x="42" y="114" fontSize="10" fill={RED} fontWeight="700">f ≤ μN</text>
      <text x="22" y="28" fontSize="10" fill={INK} fontWeight="700">F_net = ma   |   W = ΔKE</text>
    </>
  ),
  'atom-bohr': (
    <>
      <circle cx="152" cy="86" r="10" fill={RED} />
      <text x="148" y="90" fontSize="10" fill="#fff" fontWeight="700">+</text>
      <circle cx="152" cy="86" r="28" fill="none" stroke={INK} strokeWidth="1.6" strokeDasharray="4 2" />
      <circle cx="152" cy="86" r="50" fill="none" stroke={INK} strokeWidth="1.6" />
      <circle cx="180" cy="86" r="4.5" fill={GRN} />
      <circle cx="152" cy="36" r="4.5" fill={RED} />
      <text x="214" y="46" fontSize="10" fill={INK} fontWeight="700">r_n = 0.529 n² / Z Å</text>
      <text x="214" y="66" fontSize="10" fill={RED} fontWeight="700">E_n = −13.6 Z² / n² eV</text>
      <text x="214" y="86" fontSize="10" fill={GRN} fontWeight="700">L = n h / 2π</text>
      <text x="26" y="156" fontSize="9.5" fill={INK} fontWeight="700">de Broglie λ = h / mv · Δx · Δp ≥ h / 4π</text>
    </>
  ),
  'kinetics-cat': (
    <>
      <line x1="40" y1="26" x2="40" y2="140" stroke={INK} strokeWidth="2" />
      <line x1="40" y1="140" x2="278" y2="140" stroke={INK} strokeWidth="2" />
      <path d="M 48 118 Q 140 24 258 118" stroke={RED} strokeWidth="2.2" fill="none" />
      <path d="M 48 118 Q 140 62 258 118" stroke={GRN} strokeWidth="2.2" strokeDasharray="5 3" fill="none" />
      <text x="122" y="40" fontSize="9.5" fill={RED} fontWeight="700">Uncatalysed Eₐ</text>
      <text x="120" y="76" fontSize="9.5" fill={GRN} fontWeight="700">Catalyst lowers Eₐ!</text>
      <text x="48" y="158" fontSize="10" fill={INK} fontWeight="700">1st Order: t½ = 0.693 / k   ·   k = A e^(−Eₐ/RT)</text>
    </>
  ),
  'modern-photo': (
    <>
      <rect x="64" y="54" width="12" height="72" fill="rgba(27,59,130,0.2)" stroke={INK} strokeWidth="2" />
      <path d="M 22 44 L 62 74 M 22 66 L 62 96" stroke={RED} strokeWidth="2.2" markerEnd="url(#arrowR)" />
      <text x="20" y="34" fontSize="10" fill={RED} fontWeight="700">hν Photon</text>
      <path d="M 78 78 Q 146 66 218 82" stroke={GRN} strokeWidth="2" strokeDasharray="4 3" fill="none" />
      <circle cx="146" cy="72" r="5" fill={GRN} />
      <text x="136" y="60" fontSize="10" fill={GRN} fontWeight="700">e⁻ (KE_max)</text>
      <rect x="218" y="54" width="12" height="72" fill="none" stroke={INK} strokeWidth="2" />
      <text x="36" y="152" fontSize="10" fill={INK} fontWeight="700">hν = Φ₀ + KE_max = Φ₀ + eV₀   (Einstein 1905)</text>
    </>
  ),
  'calculus-int': (
    <>
      <line x1="36" y1="136" x2="276" y2="136" stroke={INK} strokeWidth="2" />
      <line x1="48" y1="24" x2="48" y2="146" stroke={INK} strokeWidth="2" />
      <path d="M 88 136 L 88 86 C 122 52 178 44 218 68 L 218 136 Z" fill="rgba(229,193,88,0.28)" stroke={RED} strokeWidth="2" />
      <text x="84" y="150" fontSize="10" fill={INK} fontWeight="700">x=a</text>
      <text x="214" y="150" fontSize="10" fill={INK} fontWeight="700">x=b</text>
      <text x="116" y="106" fontSize="11" fill={RED} fontWeight="700">Area = ∫ f(x) dx</text>
      <text x="108" y="34" fontSize="10" fill={GRN} fontWeight="700">Slope = dy/dx · Area = ∫ₐᵇ y dx</text>
    </>
  ),
  'biotech-pcr': (
    <>
      <rect x="28" y="44" width="78" height="36" rx="8" fill="rgba(27,59,130,0.08)" stroke={INK} strokeWidth="1.8" />
      <text x="38" y="60" fontSize="9.5" fill={INK} fontWeight="700">1. Denaturation</text>
      <text x="48" y="72" fontSize="9" fill={RED} fontWeight="700">94°C H-Break</text>
      <line x1="108" y1="62" x2="124" y2="62" stroke={RED} strokeWidth="2" />
      <rect x="126" y="44" width="76" height="36" rx="8" fill="rgba(30,111,78,0.1)" stroke={GRN} strokeWidth="1.8" />
      <text x="136" y="60" fontSize="9.5" fill={GRN} fontWeight="700">2. Annealing</text>
      <text x="138" y="72" fontSize="9" fill={INK} fontWeight="700">54°C Primers</text>
      <line x1="204" y1="62" x2="220" y2="62" stroke={RED} strokeWidth="2" />
      <rect x="222" y="44" width="78" height="36" rx="8" fill="rgba(184,50,46,0.1)" stroke={RED} strokeWidth="1.8" />
      <text x="230" y="60" fontSize="9.5" fill={RED} fontWeight="700">3. Extension</text>
      <text x="230" y="72" fontSize="9" fill={INK} fontWeight="700">72°C Taq Pol</text>
      <text x="34" y="114" fontSize="10" fill={INK} fontWeight="700">pBR322 Vector: ampᴿ, tetᴿ, ori, rop + EcoRI / BamHI</text>
      <text x="34" y="136" fontSize="9.5" fill={GRN} fontWeight="700">PCR Amplifies DNA 2ⁿ× in n cycles!</text>
    </>
  ),
  'human-eye': (
    <>
      <text x="24" y="20" fontSize="9.5" fill={INK} fontWeight="700">A) MYOPIA (Near-Sighted)</text>
      <ellipse cx="104" cy="60" rx="40" ry="26" fill="rgba(27,59,130,0.05)" stroke={INK} strokeWidth="2" />
      <path d="M 48 44 Q 54 60 48 76 Q 42 60 48 44" fill="rgba(184,50,46,0.15)" stroke={RED} strokeWidth="1.6" />
      <text x="22" y="96" fontSize="8.5" fill={RED} fontWeight="700">Concave (−f)</text>
      <path d="M 16 48 L 68 50 L 118 60 M 16 72 L 68 70 L 118 60" stroke={GRN} strokeWidth="1.5" fill="none" />
      <path d="M 68 50 L 142 60 M 68 70 L 142 60" stroke={RED} strokeWidth="1.4" strokeDasharray="3 2" fill="none" />
      <circle cx="118" cy="60" r="2.5" fill={GRN} />
      <text x="92" y="96" fontSize="8.5" fill={GRN} fontWeight="700">Corrected → Retina</text>

      <line x1="160" y1="22" x2="160" y2="152" stroke={PENCIL} strokeWidth="1" strokeDasharray="4 3" />

      <text x="176" y="20" fontSize="9.5" fill={INK} fontWeight="700">B) HYPERMETROPIA</text>
      <ellipse cx="256" cy="60" rx="40" ry="26" fill="rgba(30,111,78,0.05)" stroke={INK} strokeWidth="2" />
      <path d="M 196 42 Q 204 60 196 78 Q 188 60 196 42" fill="rgba(30,111,78,0.16)" stroke={GRN} strokeWidth="1.6" />
      <text x="172" y="96" fontSize="8.5" fill={GRN} fontWeight="700">Convex (+f)</text>
      <path d="M 170 60 L 220 48 L 295 60 M 170 60 L 220 72 L 295 60" stroke={RED} strokeWidth="1.5" fill="none" />
      <text x="234" y="96" fontSize="8.5" fill={INK} fontWeight="700">25 cm → 2D</text>

      <text x="20" y="130" fontSize="9" fill={INK} fontWeight="700">Far Point Defect → Concave P = −ve (Diverging)</text>
      <text x="20" y="148" fontSize="9" fill={RED} fontWeight="700">Near Point (&gt;25 cm) → Convex P = +ve · Prism δ = A(n−1)</text>
    </>
  ),
  nephron: (
    <>
      <path d="M 52 38 C 28 38 28 84 56 84 C 72 84 74 68 74 60" fill="rgba(229,193,88,0.18)" stroke={INK} strokeWidth="2.4" />
      <circle cx="52" cy="60" r="11" fill="none" stroke={RED} strokeWidth="1.8" strokeDasharray="3 2" />
      <line x1="20" y1="54" x2="43" y2="56" stroke={RED} strokeWidth="2.4" />
      <line x1="60" y1="56" x2="72" y2="42" stroke={RED} strokeWidth="1.5" />
      <text x="18" y="28" fontSize="8.8" fill={RED} fontWeight="700">Glomerulus</text>
      <text x="18" y="100" fontSize="8.8" fill={INK} fontWeight="700">Bowman Cup</text>

      {/* PCT -> Loop of Henle -> DCT -> Collecting Duct */}
      <path d="M 74 60 Q 108 32 126 60 T 134 128 Q 148 152 162 128 L 166 56 Q 198 34 232 58 L 232 146" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="252" y1="30" x2="252" y2="152" stroke={GRN} strokeWidth="4" strokeLinecap="round" />
      <line x1="232" y1="68" x2="250" y2="68" stroke={INK} strokeWidth="2.2" />
      <line x1="232" y1="108" x2="250" y2="108" stroke={INK} strokeWidth="2.2" />

      <text x="98" y="34" fontSize="9" fill={INK} fontWeight="700">PCT</text>
      <text x="116" y="164" fontSize="9" fill={RED} fontWeight="700">Loop of Henle (H₂O)</text>
      <text x="186" y="34" fontSize="9" fill={INK} fontWeight="700">DCT</text>
      <text x="260" y="92" fontSize="9" fill={GRN} fontWeight="700">Collecting</text>
      <text x="260" y="104" fontSize="9" fill={GRN} fontWeight="700">Duct → Urine</text>
      <text x="22" y="140" fontSize="8.5" fill={PENCIL}>1. Ultrafiltration · 2. Reabsorption · 3. Secretion</text>
    </>
  ),
  transformer: (
    <>
      <rect x="64" y="34" width="142" height="106" rx="8" fill="rgba(27,59,130,0.06)" stroke={INK} strokeWidth="2.6" />
      <rect x="92" y="58" width="86" height="58" rx="4" fill="#FDF9EC" stroke={INK} strokeWidth="2" />
      <rect x="98" y="42" width="74" height="8" fill="none" stroke={GRN} strokeWidth="1.4" strokeDasharray="5 3" />
      <text x="108" y="30" fontSize="9" fill={GRN} fontWeight="700">Magnetic Flux φ</text>

      {/* Primary Turns */}
      <path d="M 52 54 C 78 54 78 66 52 66 C 78 66 78 78 52 78 C 78 78 78 90 52 90 C 78 90 78 102 52 102" fill="none" stroke={RED} strokeWidth="2.2" />
      <line x1="26" y1="54" x2="52" y2="54" stroke={RED} strokeWidth="2" />
      <line x1="26" y1="102" x2="52" y2="102" stroke={RED} strokeWidth="2" />
      <text x="18" y="46" fontSize="9.5" fill={RED} fontWeight="700">AC V_p (N_p)</text>

      {/* Secondary Turns */}
      <path d="M 218 48 C 192 48 192 58 218 58 C 192 58 192 68 218 68 C 192 68 192 78 218 78 C 192 78 192 88 218 88 C 192 88 192 98 218 98 C 192 98 192 108 218 108 C 192 108 192 118 218 118" fill="none" stroke={INK} strokeWidth="2" />
      <line x1="218" y1="48" x2="268" y2="48" stroke={INK} strokeWidth="2" />
      <line x1="218" y1="118" x2="268" y2="118" stroke={INK} strokeWidth="2" />
      <rect x="260" y="68" width="16" height="32" rx="2" fill="#FDF9EC" stroke={RED} strokeWidth="2" />
      <line x1="268" y1="48" x2="268" y2="68" stroke={INK} strokeWidth="2" />
      <line x1="268" y1="100" x2="268" y2="118" stroke={INK} strokeWidth="2" />
      <text x="280" y="88" fontSize="9.5" fill={RED} fontWeight="700">R_L (V_s)</text>

      <text x="36" y="160" fontSize="9.8" fill={INK} fontWeight="700">V_s / V_p = N_s / N_p = I_p / I_s (Soft Iron Laminated Core)</text>
    </>
  ),
  'ac-generator': (
    <>
      <rect x="22" y="46" width="32" height="58" rx="4" fill="rgba(184,50,46,0.12)" stroke={RED} strokeWidth="2" />
      <text x="33" y="80" fontSize="13" fill={RED} fontWeight="700">N</text>
      <rect x="150" y="46" width="32" height="58" rx="4" fill="rgba(27,59,130,0.12)" stroke={INK} strokeWidth="2" />
      <text x="161" y="80" fontSize="13" fill={INK} fontWeight="700">S</text>

      <polygon points="72,42 134,54 134,98 72,88" fill="rgba(229,193,88,0.22)" stroke={INK} strokeWidth="2.2" />
      <text x="64" y="36" fontSize="9" fill={INK} fontWeight="700">A  Coil  B</text>
      <line x1="96" y1="92" x2="96" y2="124" stroke={INK} strokeWidth="2" />
      <line x1="110" y1="94" x2="110" y2="138" stroke={RED} strokeWidth="2" />
      <ellipse cx="96" cy="124" rx="10" ry="4" fill="none" stroke={INK} strokeWidth="2" />
      <ellipse cx="110" cy="138" rx="10" ry="4" fill="none" stroke={RED} strokeWidth="2" />
      <text x="30" y="128" fontSize="8.5" fill={INK} fontWeight="700">Slip Rings R₁,R₂</text>
      <text x="30" y="142" fontSize="8.5" fill={PENCIL}>Carbon Brushes</text>

      {/* Sine wave Output */}
      <line x1="196" y1="88" x2="300" y2="88" stroke={PENCIL} strokeWidth="1.2" />
      <line x1="202" y1="42" x2="202" y2="132" stroke={PENCIL} strokeWidth="1.2" />
      <path d="M 202 88 Q 224 38 248 88 T 294 88" fill="none" stroke={RED} strokeWidth="2.2" />
      <text x="206" y="34" fontSize="9.5" fill={RED} fontWeight="700">e = NBAω sin(ωt)</text>
      <text x="196" y="148" fontSize="9" fill={GRN} fontWeight="700">ε₀ = NBAω · AC Peak</text>
    </>
  ),
  'gauss-shell': (
    <>
      <circle cx="90" cy="88" r="34" fill="rgba(229,193,88,0.16)" stroke={INK} strokeWidth="2.6" />
      <circle cx="90" cy="88" r="18" fill="none" stroke={RED} strokeWidth="1.4" strokeDasharray="3 3" />
      <circle cx="90" cy="88" r="52" fill="none" stroke={GRN} strokeWidth="1.6" strokeDasharray="4 3" />
      <text x="80" y="92" fontSize="9.5" fill={RED} fontWeight="700">E=0</text>
      <text x="116" y="54" fontSize="9" fill={INK} fontWeight="700">+Q, R</text>
      <text x="26" y="28" fontSize="9" fill={GRN} fontWeight="700">r &gt; R (Gaussian)</text>

      {/* E vs r Graph */}
      <line x1="184" y1="138" x2="296" y2="138" stroke={INK} strokeWidth="2" />
      <line x1="184" y1="32" x2="184" y2="138" stroke={INK} strokeWidth="2" />
      <line x1="226" y1="138" x2="226" y2="48" stroke={RED} strokeWidth="2.2" />
      <line x1="184" y1="136" x2="226" y2="136" stroke={RED} strokeWidth="3" />
      <path d="M 226 48 Q 250 112 292 132" fill="none" stroke={INK} strokeWidth="2.4" />
      <text x="194" y="128" fontSize="9" fill={RED} fontWeight="700">r&lt;R: 0</text>
      <text x="222" y="152" fontSize="9.5" fill={INK} fontWeight="700">r=R</text>
      <text x="246" y="66" fontSize="9.5" fill={INK} fontWeight="700">E ∝ 1/r²</text>
      <text x="188" y="26" fontSize="9.5" fill={INK} fontWeight="700">E vs r Graph (Shell)</text>
    </>
  ),
  'meter-bridge': (
    <>
      <polyline points="42,96 42,40 124,40" fill="none" stroke={INK} strokeWidth="2.4" />
      <polyline points="170,40 278,40 278,96" fill="none" stroke={INK} strokeWidth="2.4" />
      <line x1="142" y1="40" x2="154" y2="40" stroke={INK} strokeWidth="2.4" />
      <rect x="66" y="30" width="44" height="18" fill="#FDF9EC" stroke={RED} strokeWidth="1.8" />
      <text x="82" y="43" fontSize="10" fill={RED} fontWeight="700">X</text>
      <rect x="192" y="30" width="44" height="18" fill="#FDF9EC" stroke={GRN} strokeWidth="1.8" />
      <text x="208" y="43" fontSize="10" fill={GRN} fontWeight="700">R</text>

      {/* Wire AC 100cm */}
      <line x1="42" y1="96" x2="278" y2="96" stroke={INK} strokeWidth="3" />
      <circle cx="148" cy="68" r="11" fill="#FDF9EC" stroke={INK} strokeWidth="2" />
      <text x="143" y="72" fontSize="10.5" fill={INK} fontWeight="700">G</text>
      <line x1="148" y1="40" x2="148" y2="57" stroke={INK} strokeWidth="1.8" />
      <line x1="148" y1="79" x2="148" y2="96" stroke={RED} strokeWidth="2" />
      <text x="144" y="112" fontSize="9.5" fill={RED} fontWeight="700">J (Null)</text>
      <text x="72" y="114" fontSize="9.5" fill={INK} fontWeight="700">← l cm →</text>
      <text x="188" y="114" fontSize="9.5" fill={GRN} fontWeight="700">← (100−l) →</text>
      <text x="36" y="148" fontSize="10" fill={INK} fontWeight="700">X / R = l / (100 − l)   ⇒   X = R·l / (100 − l)  (at Ig = 0)</text>
    </>
  ),
  'compound-microscope': (
    <>
      <line x1="16" y1="90" x2="304" y2="90" stroke={PENCIL} strokeWidth="1.2" strokeDasharray="4 3" />
      <ellipse cx="94" cy="90" rx="5" ry="26" fill="rgba(27,59,130,0.12)" stroke={INK} strokeWidth="2" />
      <text x="80" y="56" fontSize="9" fill={INK} fontWeight="700">Obj (fₒ)</text>
      <ellipse cx="222" cy="90" rx="6" ry="44" fill="rgba(30,111,78,0.10)" stroke={GRN} strokeWidth="2" />
      <text x="202" y="38" fontSize="9" fill={GRN} fontWeight="700">Eyepiece (fₑ)</text>

      {/* Tiny object AB -> Real inverted A'B' -> Virtual D */}
      <line x1="56" y1="90" x2="56" y2="74" stroke={RED} strokeWidth="2.4" />
      <text x="48" y="69" fontSize="8.5" fill={RED} fontWeight="700">AB</text>
      <line x1="170" y1="90" x2="170" y2="118" stroke={RED} strokeWidth="2.2" />
      <text x="156" y="130" fontSize="8.5" fill={RED} fontWeight="700">A′B′</text>
      <line x1="112" y1="90" x2="112" y2="146" stroke={INK} strokeWidth="2.4" strokeDasharray="3 2" />
      <text x="102" y="158" fontSize="8.5" fill={INK} fontWeight="700">Final A″B″ (at D)</text>

      <path d="M 56 74 L 94 74 L 170 118 L 222 140 M 56 74 L 170 118" stroke={RED} strokeWidth="1.3" fill="none" />
      <path d="M 222 140 L 112 146" stroke={INK} strokeWidth="1.2" strokeDasharray="3 2" fill="none" />
      <text x="18" y="24" fontSize="9.2" fill={INK} fontWeight="700">m = (L / fₒ) × (1 + D / fₑ)  |  Inverted + Magnified</text>
    </>
  ),
  'pn-rectifier': (
    <>
      <rect x="24" y="42" width="38" height="90" rx="4" fill="rgba(27,59,130,0.06)" stroke={INK} strokeWidth="2" />
      <text x="28" y="90" fontSize="8.5" fill={INK} fontWeight="700">T_sec</text>
      <line x1="62" y1="52" x2="132" y2="52" stroke={INK} strokeWidth="2" />
      <line x1="62" y1="122" x2="132" y2="122" stroke={INK} strokeWidth="2" />
      <line x1="62" y1="88" x2="156" y2="88" stroke={PENCIL} strokeWidth="1.6" strokeDasharray="4 2" />
      {/* Diode D1 */}
      <polygon points="104,44 104,60 120,52" fill={RED} />
      <line x1="120" y1="44" x2="120" y2="60" stroke={RED} strokeWidth="2.2" />
      <text x="106" y="38" fontSize="9" fill={RED} fontWeight="700">D₁</text>
      {/* Diode D2 */}
      <polygon points="104,114 104,130 120,122" fill={RED} />
      <line x1="120" y1="114" x2="120" y2="130" stroke={RED} strokeWidth="2.2" />
      <text x="106" y="144" fontSize="9" fill={RED} fontWeight="700">D₂</text>

      <path d="M 132 52 L 156 52 L 156 122 L 132 122" fill="none" stroke={INK} strokeWidth="2" />
      <rect x="148" y="66" width="16" height="36" fill="#FDF9EC" stroke={GRN} strokeWidth="2" />
      <text x="168" y="88" fontSize="9" fill={GRN} fontWeight="700">R_L</text>

      {/* Output Rectified Pulses */}
      <line x1="196" y1="110" x2="300" y2="110" stroke={PENCIL} strokeWidth="1.4" />
      <path d="M 200 110 Q 212 64 224 110 Q 236 64 248 110 Q 260 64 272 110 Q 284 64 296 110" fill="rgba(30,111,78,0.16)" stroke={GRN} strokeWidth="2.2" />
      <text x="200" y="54" fontSize="9.5" fill={GRN} fontWeight="700">DC Output (f_out = 2f_in)</text>
      <text x="196" y="142" fontSize="9" fill={INK} fontWeight="700">Full-Wave + Capacitor Filter</text>
    </>
  ),
  'dna-transcription': (
    <>
      <rect x="34" y="42" width="54" height="22" rx="4" fill="rgba(229,193,88,0.34)" stroke={RED} strokeWidth="1.8" />
      <text x="39" y="57" fontSize="8.8" fill={RED} fontWeight="700">Promoter</text>
      <line x1="20" y1="53" x2="296" y2="53" stroke={INK} strokeWidth="2.4" />
      <text x="18" y="42" fontSize="8.8" fill={INK} fontWeight="700">3′</text>
      <text x="292" y="42" fontSize="8.8" fill={INK} fontWeight="700">5′</text>
      <text x="108" y="42" fontSize="9" fill={INK} fontWeight="700">Template Strand (3′→5′)</text>

      <line x1="20" y1="92" x2="296" y2="92" stroke={INK} strokeWidth="2.4" />
      <text x="18" y="106" fontSize="8.8" fill={INK} fontWeight="700">5′</text>
      <text x="292" y="106" fontSize="8.8" fill={INK} fontWeight="700">3′</text>
      <text x="108" y="108" fontSize="9" fill={PENCIL} fontWeight="700">Coding Strand (Same as RNA, T→U)</text>
      <rect x="242" y="81" width="52" height="22" rx="4" fill="rgba(184,50,46,0.12)" stroke={RED} strokeWidth="1.6" />
      <text x="247" y="95" fontSize="8.2" fill={RED} fontWeight="700">Terminator</text>

      {/* Growing mRNA from RNA Pol */}
      <ellipse cx="164" cy="72" rx="28" ry="15" fill="rgba(30,111,78,0.16)" stroke={GRN} strokeWidth="2" />
      <text x="142" y="75" fontSize="8.5" fill={GRN} fontWeight="700">RNA Pol</text>
      <path d="M 152 80 Q 134 114 96 132" fill="none" stroke={RED} strokeWidth="2.4" strokeLinecap="round" />
      <text x="28" y="138" fontSize="9.5" fill={RED} fontWeight="700">5′ mRNA Growing (Uracil U replaces T!)</text>
      <text x="28" y="156" fontSize="8.8" fill={INK} fontWeight="700">5′-Capping (mGppp) + Splicing Introns + 3′ Poly-A Tail</text>
    </>
  ),
  'menstrual-hormones': (
    <>
      <line x1="34" y1="132" x2="292" y2="132" stroke={INK} strokeWidth="2" />
      <line x1="34" y1="24" x2="34" y2="132" stroke={INK} strokeWidth="2" />
      <line x1="162" y1="24" x2="162" y2="132" stroke={RED} strokeWidth="1.3" strokeDasharray="3 3" />
      <text x="134" y="20" fontSize="9" fill={RED} fontWeight="700">Day 14: LH SURGE (Ovulation)</text>

      {/* LH Surge Sharp Peak */}
      <path d="M 34 120 Q 124 118 148 112 L 162 28 L 176 114 Q 230 120 290 120" fill="none" stroke={RED} strokeWidth="2.4" />
      {/* Estrogen Biphasic */}
      <path d="M 34 126 Q 112 116 146 66 Q 176 106 218 82 Q 262 116 290 126" fill="none" stroke={INK} strokeWidth="2" />
      {/* Progesterone Luteal Dome */}
      <path d="M 34 129 L 164 127 Q 222 54 274 124 L 290 129" fill="rgba(30,111,78,0.12)" stroke={GRN} strokeWidth="2.2" />

      <text x="36" y="148" fontSize="9" fill={INK} fontWeight="700">Day 1–5 Menses</text>
      <text x="148" y="148" fontSize="9" fill={RED} fontWeight="700">Day 14</text>
      <text x="208" y="148" fontSize="9" fill={GRN} fontWeight="700">Day 15–28 Progesterone</text>
      <text x="38" y="48" fontSize="8.8" fill={RED} fontWeight="700">Red: LH  |  Blue: Estrogen  |  Green: Progesterone</text>
    </>
  ),
  'organic-highway': (
    <>
      <rect x="14" y="18" width="54" height="24" rx="5" fill="#FDF9EC" stroke={INK} strokeWidth="2" />
      <text x="22" y="34" fontSize="9" fill={INK} fontWeight="700">Alkane</text>
      <path d="M 68 30 L 96 30" stroke={RED} strokeWidth="1.8" markerEnd="url(#arrowR)" />
      <text x="70" y="23" fontSize="7.5" fill={RED} fontWeight="700">Cl₂/hν</text>

      <rect x="98" y="18" width="56" height="24" rx="5" fill="#FDF9EC" stroke={RED} strokeWidth="2" />
      <text x="106" y="34" fontSize="9" fill={RED} fontWeight="700">R−X</text>
      <path d="M 154 30 L 184 30" stroke={GRN} strokeWidth="1.8" markerEnd="url(#arrowR)" />
      <text x="155" y="23" fontSize="7.2" fill={GRN} fontWeight="700">aq.KOH</text>

      <rect x="186" y="18" width="56" height="24" rx="5" fill="#FDF9EC" stroke={GRN} strokeWidth="2" />
      <text x="193" y="34" fontSize="9" fill={GRN} fontWeight="700">R−OH</text>
      <path d="M 242 30 L 266 30" stroke={INK} strokeWidth="1.8" markerEnd="url(#arrowR)" />
      <text x="244" y="23" fontSize="7.2" fill={INK} fontWeight="700">PCC</text>

      <rect x="268" y="18" width="44" height="24" rx="5" fill="#FDF9EC" stroke={RED} strokeWidth="2" />
      <text x="272" y="34" fontSize="8.8" fill={RED} fontWeight="700">R−CHO</text>

      {/* Middle +1C / Acid / Amide / Amine bridge */}
      <path d="M 126 42 L 126 76" stroke={INK} strokeWidth="1.7" />
      <rect x="92" y="76" width="68" height="24" rx="5" fill="rgba(27,59,130,0.08)" stroke={INK} strokeWidth="1.8" />
      <text x="98" y="92" fontSize="8.8" fill={INK} fontWeight="700">R−CN (+1C)</text>

      <path d="M 160 88 L 194 88" stroke={GRN} strokeWidth="1.8" markerEnd="url(#arrowR)" />
      <text x="163" y="81" fontSize="7.2" fill={GRN} fontWeight="700">H₃O⁺</text>

      <rect x="196" y="76" width="60" height="24" rx="5" fill="#FDF9EC" stroke={RED} strokeWidth="2" />
      <text x="200" y="92" fontSize="8.6" fill={RED} fontWeight="700">R−COOH</text>
      <path d="M 290 42 L 290 88 L 258 88" fill="none" stroke={RED} strokeWidth="1.7" markerEnd="url(#arrowR)" />

      {/* Aromatic bridge */}
      <rect x="16" y="128" width="62" height="24" rx="5" fill="#FDF9EC" stroke={INK} strokeWidth="2" />
      <text x="25" y="144" fontSize="8.8" fill={INK} fontWeight="700">Benzene</text>
      <path d="M 78 140 L 106 140" stroke={RED} strokeWidth="1.8" markerEnd="url(#arrowR)" />
      <rect x="108" y="128" width="66" height="24" rx="5" fill="#FDF9EC" stroke={INK} strokeWidth="1.8" />
      <text x="114" y="144" fontSize="8.5" fill={INK} fontWeight="700">Ph−NH₂</text>
      <path d="M 174 140 L 204 140" stroke={RED} strokeWidth="1.8" markerEnd="url(#arrowR)" />
      <rect x="206" y="128" width="98" height="24" rx="5" fill="rgba(184,50,46,0.08)" stroke={RED} strokeWidth="2" />
      <text x="211" y="144" fontSize="8.2" fill={RED} fontWeight="700">Ar−N₂⁺ → Phenol</text>
      <text x="16" y="166" fontSize="8.5" fill={PENCIL} fontWeight="700">Aliphatic (−CN / R−MgX +1C · Hofmann −1C) ↔ Aromatic Diazonium Hub</text>
    </>
  ),
  'sn1-sn2-flip': (
    <>
      <line x1="160" y1="16" x2="160" y2="162" stroke={PENCIL} strokeWidth="1.4" strokeDasharray="4 4" />
      <text x="20" y="22" fontSize="9.5" fill={INK} fontWeight="700">SN2 (1 Step · 100% Inversion)</text>
      <text x="172" y="22" fontSize="9.5" fill={RED} fontWeight="700">SN1 (2 Steps · Racemic ±)</text>
      {/* Left SN2 */}
      <circle cx="88" cy="76" r="14" fill="#FDF9EC" stroke={INK} strokeWidth="2.2" />
      <text x="83" y="80" fontSize="11" fill={INK} fontWeight="700">C</text>
      <path d="M 20 76 L 68 76" stroke={GRN} strokeWidth="2.4" markerEnd="url(#arrowR)" />
      <text x="16" y="65" fontSize="9" fill={GRN} fontWeight="700">Nu⁻ Back</text>
      <line x1="102" y1="76" x2="140" y2="76" stroke={RED} strokeWidth="2" strokeDasharray="3 2" />
      <text x="128" y="65" fontSize="9" fill={RED} fontWeight="700">X⁻ Out</text>
      <text x="20" y="114" fontSize="8.6" fill={INK} fontWeight="700">Order: CH₃ &gt; 1° &gt; 2° &gt; 3°</text>
      <text x="20" y="132" fontSize="8.6" fill={GRN} fontWeight="700">Rate = k [R−X][Nu⁻]</text>
      <text x="20" y="148" fontSize="8.4" fill={PENCIL}>Umbrella Flip (Walden!)</text>
      {/* Right SN1 */}
      <circle cx="242" cy="72" r="15" fill="rgba(184,50,46,0.08)" stroke={RED} strokeWidth="2.2" />
      <text x="234" y="76" fontSize="10.5" fill={RED} fontWeight="700">C⁺</text>
      <text x="178" y="74" fontSize="8.6" fill={GRN} fontWeight="700">50% Front→</text>
      <text x="262" y="74" fontSize="8.6" fill={GRN} fontWeight="700">←50% Back</text>
      <text x="172" y="114" fontSize="8.6" fill={RED} fontWeight="700">Order: 3° &gt; Benzyl &gt; 2° &gt; 1°</text>
      <text x="172" y="132" fontSize="8.6" fill={INK} fontWeight="700">Rate = k [R−X] (Step-1 Slow)</text>
      <text x="172" y="148" fontSize="8.4" fill={PENCIL}>Planar sp² Carbocation</text>
    </>
  ),
  'benzene-eas': (
    <>
      {/* Benzene hexagon */}
      <polygon points="74,40 106,58 106,96 74,114 42,96 42,58" fill="rgba(27,59,130,0.06)" stroke={INK} strokeWidth="2.4" />
      <circle cx="74" cy="77" r="18" fill="none" stroke={RED} strokeWidth="1.8" strokeDasharray="4 2" />
      <line x1="74" y1="22" x2="74" y2="40" stroke={RED} strokeWidth="2.2" />
      <text x="58" y="17" fontSize="9.5" fill={RED} fontWeight="700">G (+M / −M)</text>
      {/* Ortho Para Meta labels */}
      <text x="111" y="61" fontSize="9" fill={GRN} fontWeight="700">o (ortho)</text>
      <text x="111" y="100" fontSize="9" fill={INK} fontWeight="700">m (meta)</text>
      <text x="64" y="128" fontSize="9" fill={GRN} fontWeight="700">p (para)</text>

      <line x1="168" y1="24" x2="168" y2="156" stroke={PENCIL} strokeWidth="1.2" strokeDasharray="3 3" />
      <text x="178" y="34" fontSize="9.4" fill={GRN} fontWeight="700">+M Ortho/Para Directors:</text>
      <text x="178" y="50" fontSize="8.8" fill={INK}>−OH, −NH₂, −OCH₃, −CH₃, −X</text>
      <text x="178" y="64" fontSize="8.4" fill={PENCIL}>Donate e⁻ into ring (Wait: −X deactivates slightly!)</text>

      <text x="178" y="96" fontSize="9.4" fill={RED} fontWeight="700">−M Meta Directors:</text>
      <text x="178" y="112" fontSize="8.8" fill={INK}>−NO₂, −CHO, −COOH, −CN, −SO₃H</text>
      <text x="178" y="126" fontSize="8.4" fill={PENCIL}>Pull e⁻ from o/p → electrophile hits meta!</text>
      <text x="18" y="160" fontSize="8.8" fill={RED} fontWeight="700">Trap: Aniline + conc.HNO₃/H₂SO₄ gives 47% META due to Anilinium −NH₃⁺!</text>
    </>
  ),
  'acid-saponify': (
    <>
      <rect x="18" y="24" width="284" height="58" rx="8" fill="rgba(30,111,78,0.06)" stroke={GRN} strokeWidth="1.8" />
      <text x="28" y="42" fontSize="9.2" fill={GRN} fontWeight="700">1. Esterification (Fruity Perfume · Reversible ⇌)</text>
      <text x="28" y="62" fontSize="9.6" fill={INK} fontWeight="700">CH₃COOH + C₂H₅OH —(conc.H₂SO₄, Δ)⇌ CH₃COOC₂H₅ + H₂O</text>

      <rect x="18" y="92" width="284" height="66" rx="8" fill="rgba(184,50,46,0.06)" stroke={RED} strokeWidth="1.8" />
      <text x="28" y="110" fontSize="9.2" fill={RED} fontWeight="700">2. Saponification &amp; Soap Micelle (Hard Water Trap!)</text>
      <text x="28" y="127" fontSize="9.2" fill={INK} fontWeight="700">Ester + NaOH —Δ→ R−COO⁻Na⁺ (Soap) + Alcohol</text>
      <text x="28" y="144" fontSize="8.6" fill={PENCIL}>Ionic Head (−COO⁻) loves Water  |  Tail (R−) traps Greasy Dirt!</text>
    </>
  ),
}

export default function NoteDiagram({ diagramKey, caption }) {
  const art = SVGS[diagramKey]
  if (!art) return null
  return (
    <figure
      style={{
        margin: '0.85rem 0',
        padding: '0.7rem 0.85rem',
        borderRadius: '12px',
        background: 'rgba(255, 255, 255, 0.72)',
        border: '1.5px dashed rgba(27, 59, 130, 0.30)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '0.15rem' }}>
        <span style={{ font: '700 0.65rem/1 var(--font-ui)', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#B8322E' }}>
          ✏ Authentic Board Ink Diagram
        </span>
      </div>
      <svg viewBox="0 0 320 174" style={{ width: '100%', maxWidth: '460px', height: 'auto', display: 'block', margin: '0 auto' }} role="img" aria-label={caption || 'Handwritten note diagram'}>
        <defs>
          <marker id="arrowR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill={RED} />
          </marker>
        </defs>
        {art}
      </svg>
      {caption && (
        <figcaption style={{ marginTop: '0.35rem', textAlign: 'center', fontSize: '0.82rem', fontFamily: 'var(--font-pen)', color: PENCIL }}>
          ↑ {caption}
        </figcaption>
      )}
    </figure>
  )
}
