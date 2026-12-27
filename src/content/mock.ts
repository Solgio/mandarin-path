/** One question per line, cells split by "|". */
export const rows = (text: string) => text.trim().split('\n').map((line) => line.split('|').map((cell) => cell.trim()))
