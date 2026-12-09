"use client"

import { useActionState, useState } from 'react'
import { saveJobAction } from '@/Actions/AdminActions'
import { AdminJob, Criterion, JobFormState } from '@/types/AdminTypes'

const EMPTY: Criterion[] = [
  { name: 'Technical skills', description: '', weight: 50 },
  { name: 'Relevant experience', description: '', weight: 30 },
  { name: 'Education', description: '', weight: 20 },
]

export default function JobForm({ job }: { job?: AdminJob }) {
  const [state, action, pending] = useActionState(saveJobAction, { success: false, message: '' } as JobFormState)
  const [criteria, setCriteria] = useState<Criterion[]>(job?.criteria ?? EMPTY)
  // controlled, because React clears uncontrolled fields after every form action, which would wipe the
  // admin's text when the backend answers with a validation error
  const [title, setTitle] = useState(job?.title ?? '')
  const [description, setDescription] = useState(job?.description ?? '')
  const [closesAt, setClosesAt] = useState(job?.closes_at.slice(0, 16) ?? '')

  const total = criteria.reduce((sum, item) => sum + (Number.isFinite(item.weight) ? item.weight : 0), 0)
  const change = (index: number, patch: Partial<Criterion>) =>
    setCriteria(list => list.map((item, position) => position === index ? { ...item, ...patch } : item))

  const errors = state.errors ?? {}

  return (
    <form action={action}>
      {job && <input type="hidden" name="id" value={job.id} />}
      <input type="hidden" name="criteria" value={JSON.stringify(criteria)} />

      <div className="input-section">
        <label htmlFor="title">Job title</label>
        <input id="title" name="title" value={title} onChange={event => setTitle(event.target.value)} placeholder="Backend engineer" />
        {errors.title && <p className="error-message">{errors.title}</p>}
      </div>

      <div className="input-section">
        <label htmlFor="description">Job description</label>
        <textarea id="description" name="description" rows={7} value={description} onChange={event => setDescription(event.target.value)} placeholder="What the person will do and what the company needs" />
        {errors.description && <p className="error-message">{errors.description}</p>}
      </div>

      <div className="input-section max-w-[260px]">
        <label htmlFor="closes_at">Applications close on (company time)</label>
        <input id="closes_at" name="closes_at" type="datetime-local" value={closesAt} onChange={event => setClosesAt(event.target.value)} />
        {errors.closes_at && <p className="error-message">{errors.closes_at}</p>}
      </div>

      <div className="mb-4">
        <div className="flex items-end justify-between mb-2">
          <div>
            <p className="text-[14px] font-semibold">Marking criteria</p>
            <p className="text-[12px] text-zinc-400">Each CV is marked 0 to 10 on every criterion. Weights decide how much each one counts and must add up to 100.</p>
          </div>
          <p className={`text-[13px] font-semibold ${total === 100 ? 'text-green-300' : 'text-red-300'}`}>Total {total} / 100</p>
        </div>

        <div className="space-y-2">
          {criteria.map((item, index) => (
            <div key={index} className="grid grid-cols-[1fr_2fr_90px_36px] gap-2 items-start">
              <input aria-label="Criterion name" value={item.name} placeholder="Name" onChange={event => change(index, { name: event.target.value })} />
              <input aria-label="What to look for" value={item.description} placeholder="What to look for (optional)" onChange={event => change(index, { description: event.target.value })} />
              <input aria-label="Weight" type="number" min={1} max={100} value={Number.isFinite(item.weight) ? item.weight : ''} onChange={event => change(index, { weight: event.target.valueAsNumber })} />
              <button type="button" aria-label="Remove criterion" className="h-[40px] text-zinc-400 hover:text-red-300 cursor-pointer" onClick={() => setCriteria(list => list.filter((_, position) => position !== index))}>✕</button>
            </div>
          ))}
        </div>
        {errors.criteria && <p className="error-message mt-1">{errors.criteria}</p>}

        <button type="button" className="mt-3 text-[13px] text-zinc-300 border border-zinc-700 rounded-md px-3 h-[34px] cursor-pointer" onClick={() => setCriteria(list => [...list, { name: '', description: '', weight: 10 }])}>
          + Add criterion
        </button>
      </div>

      <button type="submit" className="submit-btn max-w-[220px]" disabled={pending}>{pending ? 'Saving...' : job ? 'Save changes' : 'Publish job'}</button>
      {state.message && <p className="error-message-section">{state.message}</p>}
    </form>
  )
}
