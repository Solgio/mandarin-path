import { useMemo, useState } from 'react'
import { joined, sentencePinyin, tokens, wordByHanzi, wordIn, wordReadings, type Chapter, type Word } from '../content'
import { stories } from '../content/stories'
import { shuffle } from '../engine/exercises'
import { countAnswers, recordStep } from '../engine/memory'
import { update } from '../lib/store'
import { Icon } from './icons'
import { go, Pinyin, PlayButton, ReportButton, useAudio, Zh } from './parts'

/** A short story made of taught words. Any word can be tapped; the questions come after reading. */
export function StoryPage({ chapter }: { chapter: Chapter }) {
  const story = stories.get(chapter.id)!
  const audio = useAudio()
  const [picked, setPicked] = useState<{ place: string; word: Word } | null>(null)
  const [english, setEnglish] = useState(false)
  const [asking, setAsking] = useState(false)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const questions = useMemo(() => story.questions.map((q) => ({ ...q, shown: shuffle(q.options, Math.random) })), [story])
  const back = `/chapter/${chapter.id}`
  const right = (given: Record<number, string>) => questions.filter((q, i) => given[i] === q.options[0]).length
  const finished = Object.keys(answers).length === questions.length

  function look(place: string, word: Word) {
    if (picked?.place === place) return setPicked(null)
    setPicked({ place, word })
    audio.play(word.h)
  }

  function answer(i: number, option: string) {
    const given = { ...answers, [i]: option }
    setAnswers(given)
    update((p) => {
      const counted = countAnswers(p, 1, Date.now())
      return Object.keys(given).length === questions.length ? recordStep(counted, chapter.id, 'story', right(given) / questions.length) : counted
    })
  }

  return (
    <div className="session story">
      <header className="session-head">
        <button type="button" className="icon-button" aria-label="Leave the story" onClick={() => go(back)}>✕</button>
        <span className="muted small">Story: {chapter.title}</span>
      </header>

      <main className="session-body card">
        <div>
          <h1><Zh>{joined(story.zh)}</Zh></h1>
          <p className="muted">{story.title}</p>
        </div>
        <p className="muted small">Tap a word to see its pinyin and meaning.</p>
        <div className="row">
          {audio.on && (
            <button type="button" className="button quiet" onClick={() => audio.play(story.lines.map(joined).join('\n'))}>
              <Icon name="speaker" />Listen
            </button>
          )}
          <button type="button" className="button quiet" aria-pressed={english} onClick={() => setEnglish(!english)}>
            {english ? 'Hide English' : 'Show English'}
          </button>
        </div>

        <ol className="plain story-lines">
          {story.lines.map((line, i) => (
            <li key={i}>
              <PlayButton text={joined(line)} />
              <div>
                <p lang="zh-CN" className="zh story-zh">
                  {line.t.split(' ').map((token, j) => {
                    const [h] = tokens(token)
                    const listed = h && wordByHanzi.get(h)
                    if (!listed) return token
                    const word = wordIn(listed, wordReadings(line.t.split(' ').slice(j).join(' '))[0])
                    const [before, after] = token.split(h)
                    const place = `${i} ${j}`
                    return (
                      <span key={j} className="story-token">
                        {before}
                        <button type="button" className="story-word" aria-pressed={picked?.place === place} onClick={() => look(place, word)}>{h}</button>
                        {after}
                      </span>
                    )
                  })}
                </p>
                {english && <p className="muted">{line.en}</p>}
              </div>
              <ReportButton report={{ zh: joined(line), p: sentencePinyin(line.t), en: line.en, about: `Story “${story.title}”, line ${i + 1}` }} />
            </li>
          ))}
        </ol>

        {!asking ? (
          <button type="button" className="button" onClick={() => { setPicked(null); setAsking(true) }}>Answer the questions</button>
        ) : (
          questions.map((q, i) => (
            <section key={q.q} className="story-question">
              <h2>{q.q}</h2>
              <div className="options">
                {q.shown.map((option) => {
                  const given = answers[i]
                  const state = given === undefined ? '' : option === q.options[0] ? 'right' : option === given ? 'wrong' : 'other'
                  return (
                    <button key={option} type="button" disabled={given !== undefined} className={`option ${state}`} onClick={() => answer(i, option)}>
                      {option}
                      {(state === 'right' || state === 'wrong') && <span className="visually-hidden">{state === 'right' ? '(right)' : '(wrong)'}</span>}
                    </button>
                  )
                })}
              </div>
            </section>
          ))
        )}
        {finished && (
          <>
            <p role="status"><strong>{right(answers)} of {questions.length} right.</strong></p>
            <button type="button" className="button" onClick={() => go(back)}>Continue</button>
          </>
        )}
      </main>

      <div className="story-look" role="status">
        {picked && (
          <div className="card">
            <PlayButton text={picked.word.h} />
            <div>
              <Zh className="word-zh">{picked.word.h}</Zh> <Pinyin p={picked.word.p} />
              <div>{picked.word.en}</div>
            </div>
            <button type="button" className="icon-button" aria-label="Close" onClick={() => setPicked(null)}>✕</button>
          </div>
        )}
      </div>
    </div>
  )
}
