'use client'

import useFilm from '@/components/film/useFilm'
import { filmFiles } from '@/lib/films'
import Icon from '@/components/Icon'
import '@/components/crash/crash.css'

/* A 9:16 film in a phone frame: muted loop while on screen, a sound button, a progress line.
   The ads live in these (/crash-course, the parents' section); styles are crash.css's cc-film family. */
export default function PhoneFilm({ stem, label, listen = 'Hear Surinder Sir' }) {
  const files = filmFiles(stem)
  const film = useFilm(files, { threshold: 0.3 })
  return (
    <figure className="cc-film">
      <div className="cc-phone">
        <video ref={film.ref} poster={files.poster} muted loop playsInline preload="none" onClick={film.toggle} aria-label={label} />
        {/* the loop starts by itself, so a keyboard needs its own way to stop it (WCAG 2.2.2) */}
        <button type="button" className="cc-play" onClick={film.toggle} aria-label={film.playing ? 'Pause the film' : 'Play the film'}>
          <Icon name={film.playing ? 'pause' : 'play'} size={15} />
        </button>
        <button type="button" className={`cc-sound ${film.sound ? 'is-on' : ''}`} onClick={film.listen} aria-pressed={film.sound}>
          <Icon name={film.sound ? 'speaker' : 'speakerOff'} size={15} />
          <span>{film.sound ? 'Sound on' : listen}</span>
        </button>
        <span className="cc-progress" aria-hidden><i style={{ transform: `scaleX(${film.progress})` }} /></span>
      </div>
    </figure>
  )
}
