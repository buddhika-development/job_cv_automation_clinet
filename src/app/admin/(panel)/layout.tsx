import Link from 'next/link'
import { logoutAction } from '@/Actions/AdminActions'

export const metadata = { title: 'Recruitment admin' }

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-zinc-800 bg-zinc-900/70">
        <div className="max-w-[1000px] mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/admin" className="font-semibold">Recruitment admin</Link>
          <form action={logoutAction}>
            <button type="submit" className="text-[13px] text-zinc-400 hover:text-zinc-100 cursor-pointer">Sign out</button>
          </form>
        </div>
      </header>
      <main className="max-w-[1000px] mx-auto px-4 py-8">{children}</main>
    </div>
  )
}
