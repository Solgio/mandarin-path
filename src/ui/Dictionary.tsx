import { useDeferredValue, useMemo, useState } from 'react'
import { chapterIndex, joined } from '../content'
import {
  findInCourse, learnedWords, searchWords, wordExamples, wordKnowledge, wordSkills, type Entry, type Knowledge,
} from '../engine/dictionary'
import { unlocked } from '../engine/session'
import { useProgress } from '../lib/store'
import { CharacterParts } from './CharacterParts'
import { Example, Pinyin, PlayButton, Zh } from './parts'

const LEVELS: Record<Knowledge, string> = { again: 'To fix', learning: 'Learning', known: 'Known', new: 'Not practised' }
const FILTERS: Knowledge[] = ['again', 'learning', 'known']

export function Dictionary() {
  const progress = useProgress()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Knowledge>()
  const search = useDeferredValue(query)

  /** The latest words first, because those are looked up most. */
  const learned = useMemo(() => learnedWords(progress).reverse(), [progress])
  const levels = useMemo(() => new Map(learned.map((e) => [e, wordKnowledge(progress, e.word)])), [learned, progress])
  const found = useMemo(() => searchWords(learned, search), [learned, search])
  const shown = filter ? found.filter((e) => levels.get(e) === filter) : found
  const later = !found.length ? findInCourse(search) : undefined

  if (!learned.length) {
    return (
      <>
        <header className="page-head"><h1>Words</h1></header>
        <p>Nothing here yet. Every word you practise is added to this page, so that you can look it up again.</p>
        <a className="button" href="#/">Go to the course</a>
      </>
    )
  }
  return (
    <>
      <header className="page-head">
        <h1>Words</h1>
        <p className="muted">{learned.length} {learned.length === 1 ? 'word' : 'words'} learned so far. Tap a word for examples.</p>
      </header>
      <section>
        <input
          type="search" className="search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search your words"
          placeholder="Characters, pinyin or English" autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false}
        />
        <div className="filters" role="group" aria-label="How well you know them">
          {[undefined, ...FILTERS].map((f) => (
            <button key={f ?? 'all'} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f ? LEVELS[f] : 'All'} {f ? found.filter((e) => levels.get(e) === f).length : found.length}
            </button>
          ))}
        </div>
        {!shown.length && (
          <p role="status">
            {later ? <>You have not learned <Zh>{later.word.h}</Zh> ({later.word.en}) yet. It comes in HSK {later.chapter.level}, “{later.chapter.title}”.</>
              : found.length ? 'No words in this group.' : 'No word found.'}
          </p>
        )}
        <ul className="plain entries">
          {shown.map((e) => <WordEntry key={e.word.h} entry={e} level={levels.get(e)!} />)}
        </ul>
      </section>
    </>
  )
}

function WordEntry({ entry, level }: { entry: Entry; level: Knowledge }) {
  const [open, setOpen] = useState(false)
  const { word } = entry
  return (
    <li>
      <details className="entry" onToggle={(e) => setOpen(e.currentTarget.open)}>
        <summary>
          <span className="entry-word"><Zh>{word.h}</Zh> <Pinyin p={word.p} /></span>
          <span className="entry-en">{word.en}</span>
          <span className={`knowledge ${level}`}>{LEVELS[level]}</span>
        </summary>
        {open && <Details entry={entry} />}
      </details>
    </li>
  )
}

function Details({ entry }: { entry: Entry }) {
  const progress = useProgress()
  const { word, chapter } = entry
  const open = unlocked(progress, chapterIndex(chapter.id))
  const place = `HSK ${chapter.level}, ${chapter.title}`
  return (
    <div>
      <div className="row">
        <PlayButton text={word.h} />
        {open ? <a href={`#/chapter/${chapter.id}`}>{place}</a> : <span className="muted">{place}</span>}
        {open && <a href={`#/write/${chapter.id}/${chapter.words.indexOf(word)}`}>Write it by hand</a>}
      </div>
      <CharacterParts word={word.h} />
      <ul className="plain">
        {wordExamples(progress, entry).map((s) => <Example key={joined(s)} s={s} />)}
      </ul>
      <ul className="plain skill-levels" aria-label="How well you know it">
        {wordSkills(progress, word).map(([name, level]) => (
          <li key={name}><strong>{name}</strong><span className={level}>{LEVELS[level]}</span></li>
        ))}
      </ul>
    </div>
  )
}
