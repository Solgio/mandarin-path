const PATHS = {
  learn: 'M9 20l-6-3V4l6 3m0 13l6-3m-6 3V7m6 10l6 3V7l-6-3m0 13V4m0 0L9 7',
  mistakes: 'M12 8v4m0 4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
  tones: 'M3 12h3l3-8 5 16 3-8h4',
  settings: 'M4 7h9m5 0h2M4 17h2m5 0h9M15.5 4.5v5M8.5 14.5v5',
  speaker: 'M4 9v6h4l5 4V5L8 9H4zM16.5 8.5a5 5 0 0 1 0 7M19 5.5a9 9 0 0 1 0 13',
  progress: 'M4 20h16M7 16v-4M12 16V5M17 16V9',
  sounds: 'M4 10v4M8 6v12M12 9v6M16 4v16M20 10v4',
  speaking: 'M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zM6 11.5a6 6 0 0 0 12 0M12 17.5V21',
  words: 'M4 5h11v14H4zM15 8l5 1.5-3 10-5-.5M7 9h5M7 13h5',
  grammar: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.5 13.5v6M13.5 16.5h6',
  listening: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H4zM17 14h3v6h-3z',
  writing: 'M4 20l1-4L16 5l3 3L8 19l-4 1zM13.5 7.5l3 3',
  story: 'M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5v13',
  checkpoint: 'M5 21V4h12l-2 4 2 4H5',
  brush: 'M20 4c-5 1.5-9 5-11 9l2 2c4-2 7.5-6 9-11zM9 13c-2.5 0-4 1.5-4 3.5 0 1.5-1 2.5-2 3 4 1 8 0 8-4.5',
  flag: 'M6 21V4M6 4.5c4-2 8 2 12 0v9c-4 2-8-2-12 0',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  menu: 'M4 6h16M4 12h16M4 18h16',
  chevron: 'M6 9l6 6 6-6',
  lock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  flame: 'M12.5 2S18 6.5 18 12.5a6.5 6.5 0 0 1-13 0c0-1.83 .76-3.49 2-4.68 0 0-.16 2.33 1.5 3.43 0-2.75 2-6.25 4-9.25z',
}
export type IconName = keyof typeof PATHS

export const Icon = ({ name, size = 20 }: { name: IconName; size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill={name === 'flame' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={PATHS[name]} />
  </svg>
)
