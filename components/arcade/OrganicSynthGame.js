'use client'

import { useState } from 'react'
import { sfxBanana, sfxBoing, sfxSplatter, sfxZap } from '@/lib/sfx'
import { ComicBurst, LabBuddy } from '@/components/CartoonCrew'

/* ─── ORGANIC COMPOUND CHEF & TEST-TUBE DETECTIVE ───
   Game 1: Tap reagent vials in the right order to synthesize target organic
   molecules step by step.
   Game 2: Pick the winning chemical test to distinguish two mystery flasks! */

const CHEF_RECIPES = [
  {
    id: 'ch4-ethane',
    title: 'Methane (CH₄) → Ethane (C₂H₆)',
    goalFormula: 'C₂H₆',
    hint: 'Step 1 adds Cl, Step 2 DOUBLES carbon count (×2C Wurtz)!',
    steps: [
      { prompt: 'CH₄ → CH₃Cl (Replace H with Cl)', ans: 'Cl₂ / hν (Sunlight)', next: 'CH₃Cl' },
      { prompt: 'CH₃Cl → C₂H₆ (Double Chain ×2C)', ans: 'Na / dry ether (Wurtz)', next: 'C₂H₆ 🎉' },
    ],
    vials: ['Cl₂ / hν (Sunlight)', 'Na / dry ether (Wurtz)', 'aq. KOH', 'PCC / CH₂Cl₂'],
  },
  {
    id: 'prop-eth',
    title: 'Propanoic Acid (3C) → Ethanamine (2C)',
    goalFormula: 'CH₃CH₂NH₂',
    hint: 'Famous −1 Carbon Step-Down via Amide + Hofmann Bromamide!',
    steps: [
      { prompt: 'CH₃CH₂COOH → CH₃CH₂CONH₂ (Amide)', ans: 'NH₃, Δ (Heat)', next: 'CH₃CH₂CONH₂' },
      { prompt: 'CH₃CH₂CONH₂ → CH₃CH₂NH₂ (−1 Carbon!)', ans: 'Br₂ + 4 NaOH (Hofmann)', next: 'CH₃CH₂NH₂ 🎉' },
    ],
    vials: ['NH₃, Δ (Heat)', 'Br₂ + 4 NaOH (Hofmann)', 'alc. KCN', 'SnCl₂ + HCl'],
  },
  {
    id: 'ben-phe',
    title: 'Nitrobenzene → Diazonium → Phenol',
    goalFormula: 'C₆H₅OH',
    hint: 'Reduce −NO₂ → −NH₂, freeze to Diazonium at 0–5°C, then warm in Water!',
    steps: [
      { prompt: 'Ph−NO₂ → Ph−NH₂ (Aniline)', ans: 'Sn + HCl Reduction', next: 'Ph−NH₂' },
      { prompt: 'Ph−NH₂ → Ph−N₂⁺Cl⁻ (Ice Bath)', ans: 'NaNO₂ + HCl (0–5°C)', next: 'Ph−N₂⁺Cl⁻' },
      { prompt: 'Ph−N₂⁺Cl⁻ → Ph−OH (Phenol)', ans: 'Warm H₂O / H⁺', next: 'Phenol 🎉' },
    ],
    vials: ['Sn + HCl Reduction', 'NaNO₂ + HCl (0–5°C)', 'Warm H₂O / H⁺', 'Cl₂ / FeCl₃'],
  },
  {
    id: 'phe-sal',
    title: 'Phenol → Salicylaldehyde (Reimer-Tiemann)',
    goalFormula: 'o-HO−C₆H₄−CHO',
    hint: 'Classic 1-shot Phenol ortho formylation using :CCl₂ carbene!',
    steps: [
      { prompt: 'Phenol → Salicylaldehyde (−CHO at ortho)', ans: 'CHCl₃ + aq. NaOH, H⁺', next: 'Salicylaldehyde 🎉' },
    ],
    vials: ['CHCl₃ + aq. NaOH, H⁺', 'CO₂ + NaOH (Kolbe)', 'Zn dust, Δ', 'Br₂ / H₂O'],
  },
  {
    id: 'etoh-ethanal-prop2',
    title: 'Ethanol → Propan-2-ol (Carbon Climb +1C)',
    goalFormula: 'CH₃CH(OH)CH₃',
    hint: 'Stop Ethanol safely at Aldehyde first, then attack with Grignard!',
    steps: [
      { prompt: 'CH₃CH₂OH → CH₃CHO (Stop at Aldehyde)', ans: 'PCC / CH₂Cl₂', next: 'CH₃CHO' },
      { prompt: 'CH₃CHO → CH₃CH(OH)CH₃ (2° Alcohol)', ans: 'CH₃MgBr, then H₃O⁺', next: 'Propan-2-ol 🎉' },
    ],
    vials: ['PCC / CH₂Cl₂', 'CH₃MgBr, then H₃O⁺', 'conc. KMnO₄', 'NaBH₄'],
  },
]

const DETECTIVE_CASES = [
  {
    pair: 'Benzaldehyde (Ph−CHO) vs Propanal (CH₃CH₂CHO)',
    clue: 'Both give Tollens Silver Mirror! Which test shines RED-BROWN with Aliphatic Propanal while leaving Benzaldehyde unchanged?',
    ans: 'Fehling Solution (Cu²⁺/Tartrate)',
    opts: ['Fehling Solution (Cu²⁺/Tartrate)', 'Tollens Reagent', 'Neutral FeCl₃', 'NaHCO₃ Fizz'],
    effect: 'Propanal drops brick-red Cu₂O precipitate; Benzaldehyde stays cool blue!',
  },
  {
    pair: 'Phenol (Ph−OH) vs Benzoic Acid (Ph−COOH)',
    clue: 'Spot which reagent gives brisk CO₂ bubbles with Benzoic Acid ONLY while skipping Phenol!',
    ans: 'aq. NaHCO₃ (Baking Soda)',
    opts: ['aq. NaHCO₃ (Baking Soda)', 'Tollens Reagent', 'Lucas Reagent', 'Br₂ / CCl₄'],
    effect: 'FIZZ! CO₂ gas bubbles briskly from Benzoic Acid (Phenol is too weak!).',
  },
  {
    pair: 'Aniline (1° Ph−NH₂) vs N-Methylaniline (2°)',
    clue: 'Only ONE smells intensely of foul Isocyanide when heated with Chloroform + alc. KOH!',
    ans: 'Carbylamine (CHCl₃ + alc. KOH)',
    opts: ['Carbylamine (CHCl₃ + alc. KOH)', 'Iodoform Test', 'Fehling Test', 'Schiff Reagent'],
    effect: 'PWEEW! Aniline releases unmistakable Phenyl Isocyanide (1° amine exclusive!).',
  },
  {
    pair: 'Ethanol (CH₃CH₂OH) vs Methanol (CH₃OH)',
    clue: 'Warm both with Iodine + NaOH — which gives bright YELLOW CHI₃ crystal precipitate?',
    ans: 'Iodoform (I₂ + NaOH, Δ)',
    opts: ['Iodoform (I₂ + NaOH, Δ)', 'Tollens Silver Mirror', 'Carbylamine', '2,4-DNP'],
    effect: 'YELLOW CRYSTALS! Ethanol has CH₃CH(OH)− → precipitates yellow Iodoform CHI₃!',
  },
  {
    pair: '3° Alcohol (tert-Butyl) vs 1° Alcohol (Ethanol)',
    clue: 'Instant separation at room temperature using conc. HCl + anhydrous ZnCl₂!',
    ans: 'Lucas Reagent (ZnCl₂/HCl)',
    opts: ['Lucas Reagent (ZnCl₂/HCl)', 'Hinsberg PhSO₂Cl', 'Baeyer KMnO₄', 'Biuret Test'],
    effect: 'INSTANT CLOUD! 3° tert-Butyl chloride separates immediately as oily droplets!',
  },
  {
    pair: 'Ethanoic Acid vs Ethyl Acetate (Ester)',
    clue: 'Blue litmus + baking soda fizz identify the acid, while the ester smells like:',
    ans: 'NaHCO₃ Test (Fizz vs Sweet Fruit)',
    opts: ['NaHCO₃ Test (Fizz vs Sweet Fruit)', 'Molisch Violet Ring', 'Widal Test', 'Lucas Test'],
    effect: 'Fruity perfume for Ester vs brisk CO₂ bubbles for Ethanoic acid!',
  },
]

export default function OrganicSynthGame({ onEarnXp }) {
  const [mode, setMode] = useState('chef') // 'chef' | 'detective'
  const [rIdx, setRIdx] = useState(0)
  const [stepIdx, setStepIdx] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [solvedCount, setSolvedCount] = useState(0)

  const [dIdx, setDIdx] = useState(0)
  const [dStreak, setDStreak] = useState(0)
  const [dFeedback, setDFeedback] = useState(null)

  const recipe = CHEF_RECIPES[rIdx]
  const currentStep = recipe.steps[stepIdx]
  const recipeDone = stepIdx >= recipe.steps.length

  const tapVial = (vial) => {
    if (recipeDone) return
    if (vial === currentStep.ans) {
      sfxZap()
      const nextStep = stepIdx + 1
      setStepIdx(nextStep)
      if (nextStep >= recipe.steps.length) {
        sfxBanana()
        setSolvedCount((c) => c + 1)
        setFeedback(`🏆 SYNTHESIZED ${recipe.goalFormula}! +25 XP earned!`)
        onEarnXp?.(25, `Organic Synthesis: ${recipe.title}`)
      } else {
        setFeedback(`⚡ Clean step! Intermediate formed: ${currentStep.next} → pick Step ${nextStep + 1} reagent!`)
      }
    } else {
      sfxSplatter()
      setFeedback(`🧪 Wrong vial! Remember: ${recipe.hint}`)
    }
  }

  const nextRecipe = (idx = (rIdx + 1) % CHEF_RECIPES.length) => {
    sfxBoing()
    setRIdx(idx)
    setStepIdx(0)
    setFeedback('')
  }

  const dCase = DETECTIVE_CASES[dIdx]
  const pickTest = (opt) => {
    if (opt === dCase.ans) {
      sfxBanana()
      const nextSt = dStreak + 1
      setDStreak(nextSt)
      setDFeedback({ ok: true, msg: `✓ ${dCase.effect}` })
      onEarnXp?.(15, `Organic Detective: ${dCase.ans}`)
    } else {
      sfxSplatter()
      setDStreak(0)
      setDFeedback({ ok: false, msg: `Oops! Hint: ${dCase.clue}` })
    }
  }

  return (
    <div className="space-y-4 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LabBuddy
          mood="chem"
          size={62}
          line={
            mode === 'chef'
              ? `Cooking ${recipe.title}! Tap exact reagent vials in step order!`
              : 'Detective Lab: One drop of the right reagent spots any mystery flask instantly!'
          }
        />
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => { sfxBoing(); setMode('chef') }}
            className={`pt-pill ${mode === 'chef' ? 'is-on' : ''}`}
          >
            ⚗️ Compound Chef ({solvedCount} Done)
          </button>
          <button
            type="button"
            onClick={() => { sfxBoing(); setMode('detective') }}
            className={`pt-pill ${mode === 'detective' ? 'is-on' : ''}`}
          >
            🔎 Flask Detective (Streak {dStreak})
          </button>
        </div>
      </div>

      {mode === 'chef' ? (
        <div className="rounded-2xl p-4 sm:p-5 bg-black/40 border border-amber-400/35 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                Conversion #{rIdx + 1} of {CHEF_RECIPES.length}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-white m-0" style={{ fontFamily: 'var(--font-display)' }}>
                {recipe.title}
              </h3>
            </div>
            <div className="flex flex-wrap gap-1">
              {CHEF_RECIPES.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => nextRecipe(i)}
                  className={`pt-pill ${i === rIdx ? 'is-on' : ''}`}
                  style={{ padding: '0.28rem 0.6rem', fontSize: '0.72rem' }}
                >
                  #{i + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Pipeline Progress Bar */}
          <div className="flex flex-wrap items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10">
            {recipe.steps.map((st, idx) => {
              const done = idx < stepIdx
              const active = idx === stepIdx
              return (
                <div key={st.prompt} className="flex items-center gap-2">
                  <div
                    className="px-3 py-1.5 rounded-lg text-xs font-bold"
                    style={{
                      background: done ? '#16A34A' : active ? '#D97706' : 'rgba(255,255,255,0.08)',
                      color: done || active ? '#fff' : '#94A3B8',
                      border: active ? '2px solid #FDE047' : '1px solid transparent',
                    }}
                  >
                    {done ? `✓ ${st.ans} → ${st.next}` : `Step ${idx + 1}: ${st.prompt}`}
                  </div>
                  {idx < recipe.steps.length - 1 && <span className="text-amber-300 font-bold">→</span>}
                </div>
              )
            })}
          </div>

          {!recipeDone ? (
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-amber-200">
                👇 Tap the Reagent Vial for <b>Step {stepIdx + 1}: {currentStep.prompt}</b>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {recipe.vials.map((vial) => (
                  <button
                    key={vial}
                    type="button"
                    onClick={() => tapVial(vial)}
                    className="text-left px-4 py-3 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-transform hover:scale-[1.02]"
                    style={{
                      background: 'linear-gradient(145deg, rgba(30,58,138,0.85), rgba(15,23,42,0.95))',
                      border: '1.5px solid rgba(56,189,248,0.45)',
                      color: '#F8FAFC',
                    }}
                  >
                    🧪 {vial}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center space-y-3 py-2">
              <ComicBurst word="🏆 SYNTHESIS MASTERED!" tone="cake" />
              <div>
                <button
                  type="button"
                  onClick={() => nextRecipe()}
                  className="px-5 py-2.5 rounded-xl text-sm font-black cursor-pointer"
                  style={{ background: 'linear-gradient(155deg, #FEF08A, #FACC15)', color: '#422006' }}
                >
                  Next Organic Synthesis →
                </button>
              </div>
            </div>
          )}

          {feedback && (
            <p className="text-xs font-semibold px-3 py-2 rounded-xl bg-black/45 border border-amber-400/30 text-amber-200 m-0">
              {feedback}
            </p>
          )}
        </div>
      ) : (
        <div className="rounded-2xl p-4 sm:p-5 bg-black/40 border border-emerald-400/35 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="pt-chip">Case #{dIdx + 1} / {DETECTIVE_CASES.length}</span>
            <ComicBurst word={`🔥 Streak: ${dStreak}`} tone="banana" />
          </div>
          <h4 className="text-lg font-bold text-white m-0" style={{ fontFamily: 'var(--font-display)' }}>
            Distinguish: <span className="text-[#FACC15]">{dCase.pair}</span>
          </h4>
          <p className="text-xs sm:text-sm text-gray-300 m-0">{dCase.clue}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {dCase.opts.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => pickTest(opt)}
                className="text-left px-3.5 py-3 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-transform hover:scale-[1.01]"
                style={{
                  background: 'rgba(17, 35, 64, 0.92)',
                  border: '1.5px solid rgba(52, 211, 153, 0.42)',
                  color: '#F1F5FA',
                }}
              >
                🧫 {opt}
              </button>
            ))}
          </div>
          {dFeedback && (
            <div className={`flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold ${dFeedback.ok ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/40' : 'bg-rose-500/15 text-rose-300 border border-rose-400/40'}`}>
              <span>{dFeedback.msg}</span>
              {dFeedback.ok && (
                <button
                  type="button"
                  onClick={() => { sfxBoing(); setDIdx((i) => (i + 1) % DETECTIVE_CASES.length); setDFeedback(null) }}
                  className="px-3 py-1 rounded-lg bg-emerald-400 text-[#062E1B] font-black cursor-pointer"
                >
                  Next Case →
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
