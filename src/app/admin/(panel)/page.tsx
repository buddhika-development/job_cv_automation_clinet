import Link from 'next/link'
import { companyFetch, requireAdmin } from '@/lib/admin'
import { AdminJob } from '@/types/AdminTypes'
import { formatTime } from '@/lib/format'
import StatusBadge from './components/StatusBadge'

export const dynamic = 'force-dynamic'

export default async function AdminHome() {
  await requireAdmin()
  const { status, body } = await companyFetch<{ jobs?: AdminJob[], message?: string }>('/api/jobs')

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[22px] font-bold">Jobs</h1>
          <p className="text-zinc-400 text-[13px]">Applicants are ranked automatically every night after a job&apos;s end time.</p>
        </div>
        <Link href="/admin/jobs/new" className="bg-green-800 border-[1px] rounded-md border-green-600 px-4 h-[40px] flex items-center text-[14px]">New job</Link>
      </div>

      {status !== 200 && (
        <p className="error-message-section">
          {status === 401 || status === 503 ? 'The company API key is missing or wrong (COMPANY_API_KEY on both servers).' : 'The backend could not be reached.'}
        </p>
      )}

      {body.jobs && body.jobs.length === 0 && <p className="text-zinc-400">No jobs yet. Create the first one.</p>}

      {body.jobs && body.jobs.length > 0 && (
        <div className="border border-zinc-800 rounded-xl overflow-hidden">
          <table className="w-full text-[14px]">
            <thead className="bg-zinc-900 text-zinc-400 text-[12px] text-left">
              <tr><th className="p-3">Job</th><th className="p-3">Ends</th><th className="p-3">Applications</th><th className="p-3">Status</th></tr>
            </thead>
            <tbody>
              {body.jobs.map(job => (
                <tr key={job.id} className="border-t border-zinc-800 hover:bg-zinc-900/60">
                  <td className="p-3"><Link href={`/admin/jobs/${job.id}`} className="font-semibold underline-offset-2 hover:underline">{job.title}</Link></td>
                  <td className="p-3 text-zinc-300">{formatTime(job.closes_at)}</td>
                  <td className="p-3 text-zinc-300">{job.application_count}</td>
                  <td className="p-3"><StatusBadge status={job.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
