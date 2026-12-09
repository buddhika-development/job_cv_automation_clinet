import Link from 'next/link'
import { logoutAction } from '@/Actions/AdminActions'
import NavLink from './components/NavLink'

export const metadata = { title: 'Recruitment admin' }

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-zinc-800 bg-zinc-900/70">
        <div className="max-w-[1000px] mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="font-semibold whitespace-nowrap">Recruitment admin</Link>
            <nav className="flex items-center gap-1">
              {/* the jobs list is also the home page of the admin area, a job page keeps "Jobs" lit */}
              <NavLink href="/admin" exact>Jobs</NavLink>
              <NavLink href="/admin/jobs/new" exact>New job</NavLink>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {/* the public applicant form, opened in a new tab so the admin page stays open */}
            <Link href="/" target="_blank" className="text-[13px] text-zinc-400 hover:text-zinc-100">Application form ↗</Link>
            <form action={logoutAction}>
              <button type="submit" className="text-[13px] text-zinc-400 hover:text-zinc-100 cursor-pointer">Sign out</button>
            </form>
          </div>
        </div>
      </header>
      <main className="max-w-[1000px] mx-auto px-4 py-8">{children}</main>
    </div>
  )
}
