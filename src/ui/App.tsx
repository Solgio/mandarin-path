import { useEffect, useMemo, useState } from 'react'
import { chapterIndex, chapters } from '../content'
import type { Context } from '../engine/exercises'
import type { Step, Tag } from '../engine/memory'
import { buildRepair, buildReview, buildStep, unlocked } from '../engine/session'
import { getProgress, useProgress } from '../lib/store'
import { stopSpeaking } from '../lib/speech'
import { ChapterPage } from './Chapter'
import { Home } from './Home'
import { Mistakes } from './Mistakes'
import { useAudio } from './parts'
import { Session } from './Session'
import { SettingsPage } from './Settings'
import { ToneLab } from './ToneLab'

function useRoute() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const follow = () => {
      stopSpeaking()
      setHash(location.hash)
      scrollTo(0, 0)
    }
    addEventListener('hashchange', follow)
    return () => removeEventListener('hashchange', follow)
  }, [])
  return hash.replace(/^#\/?/, '').split('/')
}

const NAV = [['', 'Course'], ['mistakes', 'Mistakes'], ['tones', 'Tones'], ['settings', 'Settings']]

/** Builds the session once, when it opens, so that saving answers does not reshuffle it. */
function SessionRoute({ route }: { route: string[] }) {
  const audio = useAudio().on
  const [kind, a, b] = route
  const session = useMemo(() => {
    const ctx: Context = { progress: getProgress(), audio, random: Math.random }
    if (kind === 'review') return { title: 'Review', back: '/', queue: buildReview(ctx, Date.now()) }
    if (kind === 'repair') return { title: 'Fix mistakes', back: '/mistakes', queue: buildRepair(ctx, a as Tag | undefined) }
    const chapter = chapters[chapterIndex(a)]
    return { title: chapter.title, back: `/chapter/${a}`, queue: buildStep(chapter, b as Step, ctx) }
    // Turning audio on or off in the middle of a session must not restart it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, a, b])
  return <Session {...session} chapter={kind === 'practice' ? a : undefined} step={kind === 'practice' ? (b as Step) : undefined} />
}

const STEPS = ['sounds', 'words', 'grammar', 'listening', 'writing', 'checkpoint']

export function App() {
  const route = useRoute()
  const progress = useProgress()
  const [page, id, step] = route
  const open = chapterIndex(id) >= 0 && unlocked(progress, chapterIndex(id))

  if (page === 'review' || page === 'repair' || (page === 'practice' && open && STEPS.includes(step))) {
    return <SessionRoute key={route.join('/')} route={route} />
  }
  return (
    <div className="shell">
      <nav className="nav" aria-label="Main">
        {NAV.map(([path, label]) => (
          <a key={path} href={`#/${path}`} aria-current={page === path || (path === '' && page === 'chapter') ? 'page' : undefined}>{label}</a>
        ))}
      </nav>
      <main>
        {page === 'chapter' && open ? <ChapterPage key={id} chapter={chapters[chapterIndex(id)]} />
          : page === 'mistakes' ? <Mistakes />
          : page === 'tones' ? <ToneLab />
          : page === 'settings' ? <SettingsPage />
          : <Home />}
      </main>
    </div>
  )
}
