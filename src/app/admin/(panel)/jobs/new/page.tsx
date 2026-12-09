import Link from 'next/link'
import { requireAdmin } from '@/lib/admin'
import JobForm from '../../components/JobForm'

export default async function NewJobPage() {
  await requireAdmin()
  return (
    <div className="max-w-[760px]">
      <Link href="/admin" className="text-[13px] text-zinc-400">← All jobs</Link>
      <h1 className="text-[22px] font-bold mt-2 mb-6">New job</h1>
      <JobForm />
    </div>
  )
}
