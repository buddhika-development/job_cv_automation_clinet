// The backend sends times in the company timezone (2026-12-20T17:00:00+05:30). Show the clock time as sent.
export function formatTime(iso: string | null) {
  if (!iso) return '-'
  return `${iso.slice(0, 10)} ${iso.slice(11, 16)}`
}
