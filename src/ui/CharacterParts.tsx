import { useEffect, useState } from 'react'
import { Pinyin, Zh } from './parts'

/** Meaning part, what it means, sound part, its pinyin; or one sentence about the whole character. */
type Origin = [string, string, string, string] | [string]

let loaded: Record<string, Origin> | undefined

/** What the characters of a word are made of, as a help to remember them. Some characters have no known explanation. */
export function CharacterParts({ word }: { word: string }) {
  const [origins, setOrigins] = useState(loaded)
  useEffect(() => {
    // Loaded when it is first needed, because it is not part of every screen. Without it, the word is still complete.
    if (!loaded) import('../content/character-parts.json').then((m) => setOrigins((loaded = m.default as unknown as Record<string, Origin>)), () => {})
  }, [])
  const shown = [...new Set(word)].filter((c) => origins?.[c])
  if (!origins || !shown.length) return null
  return (
    <ul className="plain char-parts" aria-label="Parts of the characters">
      {shown.map((c) => {
        const [about, hint, sound, p] = origins[c]
        return (
          <li key={c}>
            <Zh className="char-whole">{c}</Zh>
            {sound && p
              ? <span><Zh>{about}</Zh> gives the meaning{hint && <> ({hint})</>}, <Zh>{sound}</Zh> <Pinyin p={p} /> the sound</span>
              : <span>{about}</span>}
          </li>
        )
      })}
    </ul>
  )
}
