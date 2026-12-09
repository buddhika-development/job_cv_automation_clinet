import { NextRequest, NextResponse } from 'next/server'

// Keeps visitors out of /admin unless they hold the session cookie made by the login action.
// (Pages check it again with requireAdmin(), this is the first gate.)
async function expectedToken() {
    const data = new TextEncoder().encode(`cv-automation-admin:${process.env.ADMIN_PASSWORD ?? ''}`)
    const digest = await crypto.subtle.digest('SHA-256', data)
    return Array.from(new Uint8Array(digest)).map(byte => byte.toString(16).padStart(2, '0')).join('')
}

export async function middleware(request: NextRequest) {
    if (request.nextUrl.pathname === '/admin/login') return NextResponse.next()

    const cookie = request.cookies.get('admin_session')?.value
    if (process.env.ADMIN_PASSWORD && cookie === await expectedToken()) return NextResponse.next()

    return NextResponse.redirect(new URL('/admin/login', request.url))
}

export const config = { matcher: ['/admin/:path*'] }
