import 'server-only'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

// The company API key and the admin password only exist on the Next.js server.
// The browser never sees the key: pages and server actions call Flask from here.
const API_SERVER_URL = process.env.API_SERVER_URL ?? 'http://127.0.0.1:8000'

export const SESSION_COOKIE = 'admin_session'

// the cookie value is a hash of the password, so changing the password signs everybody out
export async function sessionToken(): Promise<string> {
    const password = process.env.ADMIN_PASSWORD ?? ''
    const data = new TextEncoder().encode(`cv-automation-admin:${password}`)
    const digest = await crypto.subtle.digest('SHA-256', data)
    return Array.from(new Uint8Array(digest)).map(byte => byte.toString(16).padStart(2, '0')).join('')
}

export async function requireAdmin() {
    if (!process.env.ADMIN_PASSWORD) redirect('/admin/login')
    const store = await cookies()
    if (store.get(SESSION_COOKIE)?.value !== await sessionToken()) redirect('/admin/login')
}

// Calls the Flask company API with the secret key. Returns the status and the parsed body.
export async function companyFetch<T = unknown>(path: string, init: RequestInit = {}): Promise<{ status: number, body: T }> {
    const response = await fetch(`${API_SERVER_URL}${path}`, {
        ...init,
        cache: 'no-store',
        headers: {
            'Content-Type': 'application/json',
            'X-API-Key': process.env.COMPANY_API_KEY ?? '',
            ...init.headers,
        },
    })

    return { status: response.status, body: await response.json().catch(() => ({})) as T }
}
