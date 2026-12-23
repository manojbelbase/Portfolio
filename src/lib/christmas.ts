/** Christmas decorations follow each visitor's local calendar, December 1–25. */
export function isChristmasSeason(date = new Date()): boolean {
  return date.getMonth() === 11 && date.getDate() <= 25;
}
