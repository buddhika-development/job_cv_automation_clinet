const STYLES: Record<string, string> = {
  OPEN: 'bg-green-500/15 text-green-300 border-green-500/30',
  CLOSED: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  RANKED: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
}

const LABELS: Record<string, string> = {
  OPEN: 'Open for applications',
  CLOSED: 'Ranking in progress',
  RANKED: 'Ranked',
}

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`text-[12px] px-2 py-[2px] rounded-full border whitespace-nowrap ${STYLES[status] ?? ''}`}>
      {LABELS[status] ?? status}
    </span>
  )
}
