"use client"

import Link from 'next/link'
import { useActionState } from 'react'
import { loginAction } from '@/Actions/AdminActions'
import { JobFormState } from '@/types/AdminTypes'

export default function LoginPage() {
  const [state, action, pending] = useActionState(loginAction, { success: false, message: '' } as JobFormState)

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-[380px] bg-zinc-900/70 p-8 border-dashed border-[1px] border-zinc-500 rounded-2xl">
        <h1 className="text-[22px] font-bold">Recruitment admin</h1>
        <p className="text-zinc-400 text-[13px] mb-6">Sign in to manage jobs and see the ranked applicants.</p>
        <form action={action}>
          <div className="input-section">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" autoFocus />
          </div>
          <button type="submit" className="submit-btn" disabled={pending}>{pending ? 'Signing in...' : 'Sign in'}</button>
          {state.message && <p className="error-message-section">{state.message}</p>}
        </form>
        <Link href="/" className="block mt-5 text-center text-[13px] text-zinc-400 hover:text-zinc-100">← Back to the application form</Link>
      </div>
    </div>
  )
}
