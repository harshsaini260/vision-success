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
}

export default function NoteDiagram({ diagramKey, caption }) {
  const art = SVGS[diagramKey]
  if (!art) return null
  return (
    <figure
      style={{
        margin: '0.85rem 0',
        padding: '0.6rem 0.75rem',
        borderRadius: '10px',
        background: 'rgba(255, 255, 255, 0.55)',
        border: '1.5px dashed rgba(27, 59, 130, 0.28)',
      }}
    >
      <svg viewBox="0 0 320 174" style={{ width: '100%', maxWidth: '380px', height: 'auto', display: 'block', margin: '0 auto' }} role="img" aria-label={caption || 'Handwritten note diagram'}>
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
