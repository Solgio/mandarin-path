import { joined, type Chapter } from '../content'
import { stories } from '../content/stories'

export type Material = 'words' | 'sentences' | 'dialogues' | 'stories'

/** One thing to hear: Chinese, and what it means. */
export interface Track { zh: string; en: string; from: string }

/** Everything of one kind in these chapters, in the order of the course. */
export function buildTracks(chapters: Chapter[], material: Material): Track[] {
  return chapters.flatMap((c) => {
    const lines = material === 'words' ? c.words.map((w) => ({ t: w.h, en: w.en }))
      : material === 'sentences' ? c.sentences
      : material === 'dialogues' ? c.dialogue.lines
      : stories.get(c.id)?.lines ?? []
    return lines.map((l) => ({ zh: joined(l.t), en: spoken(l.en), from: c.title }))
  })
}

/** "to eat; food (formal)" → "to eat, food": brackets and signs only disturb when they are read aloud. */
const spoken = (en: string) => en.replace(/\s*\([^)]*\)/g, '').replace(/\s*[;/]\s*/g, ', ').replace(/^[\s,]+|[\s,]+$/g, '') || en.replace(/[()]/g, '')
