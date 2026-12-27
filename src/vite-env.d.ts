/// <reference types="vite/client" />

/** Stroke data for the characters of the course, made by the `strokes` plugin in vite.config.ts. */
declare module 'virtual:strokes' {
  import type { CharacterJson } from 'hanzi-writer'
  const data: { notice: string; characters: Record<string, CharacterJson> }
  export default data
}
