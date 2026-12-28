import { useEffect, useMemo, useState } from 'react'
import { chapterIndex, chapters, levels } from '../content'
import type { Context } from '../engine/exercises'
import { dayKey, streak, type Step, type Tag } from '../engine/memory'
import { buildRepair, buildReview, buildSkipTest, buildStep, currentLevel, openMistakes, unlocked } from '../engine/session'
import { getProgress, useProgress } from '../lib/store'
import { useSync } from '../lib/sync'
import { needsAttention } from './Sync'
import { WriteChapter, WriteHome, WriteRoute } from './Write'
import { stopSpeaking } from '../lib/speech'
import { ChapterPage } from './Chapter'
import { Dictionary } from './Dictionary'
import { Home } from './Home'
import { Listen } from './Listen'
import { Mistakes } from './Mistakes'
import { EXAMS, type MockLevel } from '../engine/mock'
import { MockTest } from './MockTest'
import { ProgressPage } from './ProgressPage'
import { Icon, type IconName } from './icons'
import { useAudio, Zh } from './parts'
import { Session } from './Session'
import { SettingsPage } from './Settings'
import { StoryPage } from './StoryPage'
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

const NAV: [string, string, IconName][] = [
  ['', 'Learn', 'learn'], ['write', 'Write', 'brush'], ['words', 'Words', 'words'], ['mistakes', 'Mistakes', 'mistakes'], ['tones', 'Tones', 'tones'], ['settings', 'Settings', 'settings'],
  ['progress', 'Progress', 'progress'],
]
const DAILY_GOAL = 40
/** Whether the wide menu is folded. It depends on the screen, so it is not part of the synced progress. */
const MENU_KEY = 'mandarin-path-menu'

function Header() {
  const progress = useProgress()
  const now = Date.now()
  const today = progress.days[dayKey(now)] ?? 0
  const share = Math.min(today / DAILY_GOAL, 1)
  const days = streak(progress, now)
  return (
    <header className="app-head">
      <a className="brand" href="#/">
        <Zh className="seal">文</Zh>
        <span><strong>Mandarin Path</strong><span className="level-badge">HSK {currentLevel(progress)}</span></span>
      </a>
      <a className="today" href="#/progress" title="Open your progress" aria-label={`Progress: ${days} ${days === 1 ? 'day' : 'days'} in a row, ${today} of ${DAILY_GOAL} answers today`}>
        <span className="streak"><Icon name="flame" size={16} />{days}</span>
        <span className="ring">
          <svg viewBox="0 0 36 36" aria-hidden="true">
            <circle cx="18" cy="18" r="15" />
            {share > 0 && <circle className="ring-value" cx="18" cy="18" r="15" pathLength="100" strokeDasharray={`${share * 100} 100`} />}
          </svg>
          <span>{today}</span>
        </span>
      </a>
    </header>
  )
}

/** Builds the session once, when it opens, so that saving answers does not reshuffle it. */
function SessionRoute({ route }: { route: string[] }) {
  const audio = useAudio().on
  const [kind, a, b] = route
  const session = useMemo(() => {
    const ctx: Context = { progress: getProgress(), audio, random: Math.random }
    if (kind === 'review') return { title: 'Review', back: '/', queue: buildReview(ctx, Date.now()), more: `/review/${(Number(a) || 1) + 1}` }
    if (kind === 'skip') return { title: `HSK ${a} test`, back: '/', queue: buildSkipTest(Number(a), ctx), skips: Number(a) }
    if (kind === 'repair') return { title: 'Fix mistakes', back: '/mistakes', queue: buildRepair(ctx, a as Tag | undefined) }
    const chapter = chapters[chapterIndex(a)]
    return { title: chapter.title, back: `/chapter/${a}`, queue: buildStep(chapter, b as Step, ctx) }
    // Turning audio on or off in the middle of a session must not restart it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, a, b])
  return <Session {...session} chapter={kind === 'practice' ? a : undefined} step={kind === 'practice' ? (b as Step) : undefined} />
}

const STEPS = ['sounds', 'words', 'grammar', 'listening', 'speaking', 'writing', 'checkpoint']

export function App() {
  const route = useRoute()
  const progress = useProgress()
  const { problem } = useSync()
  const [folded, setFolded] = useState(() => localStorage.getItem(MENU_KEY) === 'folded')
  const [page, id, step] = route
  const open = chapterIndex(id) >= 0 && unlocked(progress, chapterIndex(id))

  if (page === 'review' || page === 'repair' || (page === 'skip' && levels.some((l) => String(l.number) === id)) || (page === 'practice' && open && STEPS.includes(step))) {
    return <SessionRoute key={route.join('/')} route={route} />
  }
  if (page === 'practice' && open && step === 'story') return <StoryPage key={id} chapter={chapters[chapterIndex(id)]} />
  if (page === 'test') return <MockTest key={id} level={id in EXAMS ? (Number(id) as MockLevel) : 1} />

  function toggleMenu() {
    localStorage.setItem(MENU_KEY, folded ? 'open' : 'folded')
    setFolded(!folded)
  }

  if (page === 'write' && ((step && open) || id === 'review')) return <WriteRoute key={route.join('/')} route={route} />

  const view = page === 'chapter' && open ? 'chapter' : page === 'write' && open ? 'write-chapter' : ['write', 'words', 'listen', 'mistakes', 'tones', 'settings', 'progress'].includes(page) ? page : 'home'
  return (
    <div className={folded ? 'shell folded' : 'shell'}>
      <Header />
      <nav className="nav" aria-label="Main">
        <button type="button" className="fold" aria-expanded={!folded} aria-label="Full menu" title={folded ? 'Unfold the menu' : 'Fold the menu'} onClick={toggleMenu}>
          <Icon name="menu" />
        </button>
        {NAV.map(([path, label, icon]) => (
          <a key={path} href={`#/${path}`} className={path === 'progress' ? 'wide-only' : undefined} aria-current={page === path || (path === '' && page === 'chapter') ? 'page' : undefined}>
            <Icon name={icon} />{label}
            {path === 'mistakes' && openMistakes(progress).length > 0 && <span className="dot"><span className="visually-hidden">, some open</span></span>}
            {path === 'settings' && needsAttention(problem) && <span className="dot"><span className="visually-hidden">, sync needs attention</span></span>}
          </a>
        ))}
      </nav>
      <main className={`view-${view}`}>
        {view === 'chapter' ? <ChapterPage key={id} chapter={chapters[chapterIndex(id)]} />
          : view === 'write-chapter' ? <WriteChapter key={id} chapter={chapters[chapterIndex(id)]} />
          : view === 'write' ? <WriteHome />
          : view === 'words' ? <Dictionary />
          : view === 'listen' ? <Listen />
          : view === 'mistakes' ? <Mistakes />
          : view === 'tones' ? <ToneLab />
          : view === 'settings' ? <SettingsPage />
          : view === 'progress' ? <ProgressPage />
          : <Home />}
      </main>
    </div>
  )
}
