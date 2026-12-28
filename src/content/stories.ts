import level1 from './stories1'
import level2 from './stories2'
import level3 from './stories3'
import level4 from './stories4'
import type { Sentence } from './types'

export interface Story {
  title: string
  /** Space separated, like a sentence. */
  zh: string
  lines: Sentence[]
  /** The first option is the correct one; they are shuffled on screen. */
  questions: { q: string; options: string[] }[]
}

const cells = (line: string) => line.split('|').map((cell) => cell.trim())

/**
 * One story per chapter: "# chapter id | Chinese title | English title", then "Chinese | English" lines,
 * then "? question | right | wrong | wrong". Every word must be taught by the end of that chapter.
 */
function parse(text: string): [string, Story][] {
  return text.trim().split(/\n\s*\n/).map((block) => {
    const [head, ...rest] = block.split('\n')
    const [id, zh, title] = cells(head.slice(1))
    return [id, {
      zh, title,
      lines: rest.filter((l) => !l.startsWith('?')).map((l) => { const [t, en] = cells(l); return { t, en } }),
      questions: rest.filter((l) => l.startsWith('?')).map((l) => { const [q, ...options] = cells(l.slice(1)); return { q, options } }),
    }]
  })
}

/** By chapter id. */
export const stories = new Map([level1, level2, level3, level4].flatMap(parse))
