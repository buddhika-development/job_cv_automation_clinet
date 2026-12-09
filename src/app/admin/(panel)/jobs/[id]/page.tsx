import Link from 'next/link'
import { notFound } from 'next/navigation'
import { companyFetch, requireAdmin } from '@/lib/admin'
import { AdminJob, RankedApplicant } from '@/types/AdminTypes'
import JobForm from '../../components/JobForm'
import StatusBadge from '../../components/StatusBadge'
import RankingTable from '../../components/RankingTable'

export const dynamic = 'force-dynamic'

export default async function JobPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin()
  const { id } = await params

  const jobResponse = await companyFetch<{ job?: AdminJob }>(`/api/jobs/${id}`)
  if (jobResponse.status === 404 || !jobResponse.body.job) notFound()
  const job = jobResponse.body.job

  const ranking = job.status === 'RANKED'
    ? (await companyFetch<{ ranking?: RankedApplicant[] }>(`/api/jobs/${id}/ranking`)).body.ranking ?? []
    : null

  return (
    <div>
      <Link href="/admin" className="text-[13px] text-zinc-400">← All jobs</Link>
      <div className="flex items-center gap-3 mt-2 mb-1">
        <h1 className="text-[22px] font-bold">{job.title}</h1>
        <StatusBadge status={job.status} />
      </div>
      <p className="text-zinc-400 text-[13px] mb-8">
        {job.application_count} application{job.application_count === 1 ? '' : 's'} so far
        {job.ranked_at && <> · ranked {job.ranked_at.slice(0, 10)} {job.ranked_at.slice(11, 16)}</>}
      </p>

      {ranking ? (
        <>
          <h2 className="text-[16px] font-semibold mb-3">Ranking, best match first</h2>
          <RankingTable ranking={ranking} />
          <h2 className="text-[16px] font-semibold mt-10 mb-3">Marking criteria used</h2>
          <ul className="text-[14px] text-zinc-300 space-y-1">
            {job.criteria.map(item => (
              <li key={item.id}><span className="font-semibold">{item.name}</span> ({item.weight}%){item.description && <span className="text-zinc-400"> - {item.description}</span>}</li>
            ))}
          </ul>
        </>
      ) : job.status === 'OPEN' ? (
        <div className="max-w-[760px]">
          <p className="text-[13px] text-zinc-400 mb-4">You can edit this job until its end time. The ranking is created by the nightly run (21:00) after the end time.</p>
          <JobForm job={job} />
        </div>
      ) : (
        <p className="text-zinc-300">The ranking is being prepared. Refresh this page in a moment.</p>
      )}
    </div>
  )
}
