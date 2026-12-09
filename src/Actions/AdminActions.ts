"use server"

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { SESSION_COOKIE, companyFetch, requireAdmin, sessionToken } from '@/lib/admin'
import { AdminJob, Criterion, JobFormState } from '@/types/AdminTypes'

export async function loginAction(_: JobFormState, formData: FormData): Promise<JobFormState> {
    const password = process.env.ADMIN_PASSWORD

    if (!password) {
        return { success: false, message: 'The admin password is not configured on the server (ADMIN_PASSWORD)' }
    }
    if (formData.get('password') !== password) {
        return { success: false, message: 'Wrong password' }
    }

    const store = await cookies()
    store.set(SESSION_COOKIE, await sessionToken(), { httpOnly: true, sameSite: 'lax', path: '/admin', maxAge: 60 * 60 * 8 })
    redirect('/admin')
}

export async function logoutAction() {
    const store = await cookies()
    store.delete({ name: SESSION_COOKIE, path: '/admin' })
    redirect('/admin/login')
}

// Creates a job (no id) or updates one (id in the form). The criteria arrive as a JSON string.
export async function saveJobAction(_: JobFormState, formData: FormData): Promise<JobFormState> {
    await requireAdmin()

    const id = formData.get('id') as string | null
    let criteria: Criterion[] = []
    try {
        criteria = JSON.parse(formData.get('criteria') as string)
    } catch {
        return { success: false, message: 'The marking criteria could not be read' }
    }

    const closesAt = (formData.get('closes_at') as string) ?? ''
    const payload = {
        title: formData.get('title'),
        description: formData.get('description'),
        // a time without an offset is read in the company timezone by the backend
        closes_at: closesAt.length === 16 ? `${closesAt}:00` : closesAt,
        criteria: criteria.map(({ name, description, weight }) => ({ name, description, weight })),
    }

    const { status, body } = await companyFetch<{ job?: AdminJob, message?: string, errors?: Record<string, string> }>(
        id ? `/api/jobs/${id}` : '/api/jobs',
        { method: id ? 'PUT' : 'POST', body: JSON.stringify(payload) },
    )

    if (status === 422) return { success: false, message: body.message ?? 'Please fix the highlighted fields', errors: body.errors }
    if (status === 409) return { success: false, message: body.message ?? 'This job can no longer be edited' }
    if (status !== 200 && status !== 201 || !body.job) {
        return { success: false, message: body.message ?? 'The server could not save the job' }
    }

    revalidatePath('/admin')
    redirect(`/admin/jobs/${body.job.id}`)
}
