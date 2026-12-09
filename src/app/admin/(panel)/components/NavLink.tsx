"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Navigation link that is highlighted while its page (or a page below it) is open.
// `exact` keeps "Jobs" from being highlighted on /admin/jobs/new.
export default function NavLink({ href, exact = false, children }: { href: string, exact?: boolean, children: React.ReactNode }) {
  const pathname = usePathname()
  const active = exact ? pathname === href : pathname.startsWith(href)

  return (
    <Link
      href={href}
      className={`text-[13px] px-3 h-8 flex items-center rounded-md ${active ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:text-zinc-100'}`}
    >
      {children}
    </Link>
  )
}
