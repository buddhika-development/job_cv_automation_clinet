import { RankedApplicant } from '@/types/AdminTypes'

function scoreColor(total: number | null) {
  if (total === null) return 'text-zinc-400'
  if (total >= 75) return 'text-green-300'
  if (total >= 50) return 'text-amber-300'
  return 'text-red-300'
}

// Server component: the per-applicant breakdown opens with the native <details> element, no JavaScript needed.
export default function RankingTable({ ranking }: { ranking: RankedApplicant[] }) {
  if (ranking.length === 0) return <p className="text-zinc-400">Nobody applied for this job.</p>

  return (
    <div className="space-y-2">
      {ranking.map(item => (
        <details key={item.application_id} className="border border-zinc-800 rounded-xl bg-zinc-900/50 open:bg-zinc-900">
          <summary className="flex items-center gap-4 p-3 cursor-pointer list-none">
            <span className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-[13px] font-bold shrink-0">{item.rank}</span>
            <span className="flex-1 min-w-0">
              <span className="block font-semibold truncate">{item.applicant.name || 'Unnamed applicant'}</span>
              <span className="block text-[12px] text-zinc-400 truncate">{item.applicant.email}</span>
            </span>
            {item.status === 'SCORING_FAILED' && <span className="text-[12px] text-red-300 border border-red-400/30 rounded-full px-2">Could not be scored</span>}
            <span className={`text-[20px] font-bold w-[72px] text-right ${scoreColor(item.total_score)}`}>{item.total_score === null ? '-' : item.total_score.toFixed(1)}</span>
          </summary>

          <div className="px-4 pb-4 pt-1 border-t border-zinc-800">
            <div className="space-y-3 mt-3">
              {item.scores.map(score => (
                <div key={score.criterion}>
                  <div className="flex items-center gap-3 text-[13px]">
                    <span className="font-semibold">{score.criterion}</span>
                    <span className="text-zinc-500">weight {score.weight}%</span>
                    <span className="ml-auto font-semibold">{score.score} / 10</span>
                  </div>
                  <div className="h-[5px] rounded bg-zinc-800 mt-1"><div className="h-full rounded bg-green-600" style={{ width: `${score.score * 10}%` }} /></div>
                  <p className="text-[12px] text-zinc-400 mt-1">{score.reason}</p>
                </div>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mt-4 text-[12px] text-zinc-300">
              <p><span className="text-zinc-500">Contact: </span>{item.applicant.contact || '-'}</p>
              <p><span className="text-zinc-500">Submitted: </span>{item.submitted_at ? `${item.submitted_at.slice(0, 10)} ${item.submitted_at.slice(11, 16)}` : '-'}</p>
              <p className="sm:col-span-2"><span className="text-zinc-500">Education: </span>{item.applicant.education || '-'}</p>
              <p className="sm:col-span-2"><span className="text-zinc-500">Experience: </span>{item.applicant.experience || '-'}</p>
              <p className="sm:col-span-2"><span className="text-zinc-500">Projects: </span>{item.applicant.projects || '-'}</p>
            </div>
          </div>
        </details>
      ))}
    </div>
  )
}
