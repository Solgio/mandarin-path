export interface Word {
  h: string
  p: string
  en: string
  /** Useful word that is not on any HSK list used so far. */
  extra?: boolean
}

export interface Sentence {
  /** Words separated by spaces. Every word must already be taught. */
  t: string
  en: string
  /** Other correct ways to write it, also space separated. */
  alt?: string[]
}

export interface Check {
  id: string
  /** "gap": pick the word for ___ . "judge": pick the correct sentence. */
  kind: 'gap' | 'judge'
  q: string
  en: string
  /** The first option is the correct one; they are shuffled on screen. */
  options: string[]
  why: string
}

export interface Grammar {
  title: string
  pattern: string
  body: string[]
  examples: Sentence[]
  checks: Check[]
}

export interface Sound {
  h: string
  p: string
}

export interface SoundLesson {
  title: string
  body: string[]
  /** Sounds in a group are easily confused with each other. */
  groups: Sound[][]
}

export interface Dialogue {
  title: string
  lines: { who: string; t: string; en: string }[]
  /** The first option is the correct one. */
  questions: { q: string; options: string[] }[]
}

export interface Chapter {
  id: string
  level: number
  title: string
  /** Short Chinese title, made of words from the chapter. */
  zh: string
  goal: string
  sounds: SoundLesson
  words: Word[]
  grammar: Grammar[]
  sentences: Sentence[]
  dialogue: Dialogue
}
