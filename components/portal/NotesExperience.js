'use client'

import { useState } from 'react'
import HandwrittenReader from '@/components/portal/HandwrittenReader'
import ScienceArcade from '@/components/arcade/ScienceArcade'

export default function NotesExperience({ notes = [] }) {
  const [labId, setLabId] = useState('chem')

  const launchLab = (targetLab) => {
    setLabId(targetLab)
    setTimeout(() => document.getElementById('science-arcade')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
  }

  return (
    <div className="space-y-8">
      <HandwrittenReader
        notes={notes}
        studentName="Visitor Copy"
        kickerText="Open To All · Class 10, 11 & 12 PCM & PCB · Harsh Saini Font + Interactive Brain Hacks"
        headingNode={<>Complete Handwritten <em>Notebooks</em> ({notes.length})</>}
        onLaunchLab={launchLab}
      />

      <ScienceArcade initialLab={labId} />
    </div>
  )
}
