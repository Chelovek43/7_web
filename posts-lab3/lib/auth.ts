import 'server-only'
import { cookies } from 'next/headers'
import { SignJWT, jwtVerify } from 'jose'
import { timingSafeEqual, scryptSync } from 'node:crypto'
import type { Viewer } from './types'

const cookieName = 'posts_session'
function secret() {
  const value = process.env.SESSION_SECRET
  if (!value || value.length < 32) throw new Error('Укажите SESSION_SECRET длиной не менее 32 символов в .env.local')
  return new TextEncoder().encode(value)
}
function equalPassword(input: string, expected: string) {
  const first = scryptSync(input, 'posts-lab3-login', 32)
  const second = scryptSync(expected, 'posts-lab3-login', 32)
  return timingSafeEqual(first, second)
}
export function checkCredentials(name: string, password: string): Viewer | null {
  const userPassword = process.env.DEMO_USER_PASSWORD
  const adminPassword = process.env.DEMO_ADMIN_PASSWORD
  if (!userPassword || !adminPassword || userPassword === adminPassword) throw new Error('Настройте разные пароли в .env.local')
  if (name === 'user' && equalPassword(password, userPassword)) return { name: 'user', role: 'user' }
  if (name === 'admin' && equalPassword(password, adminPassword)) return { name: 'admin', role: 'admin' }
  return null
}
export async function createSession(viewer: Viewer) {
  const token = await new SignJWT({ role: viewer.role }).setProtectedHeader({ alg: 'HS256' }).setSubject(viewer.name).setIssuedAt().setExpirationTime('8h').sign(secret())
  ;(await cookies()).set(cookieName, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 8 * 60 * 60 })
}
export async function getSession(): Promise<Viewer | null> {
  const token = (await cookies()).get(cookieName)?.value
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, secret(), { algorithms: ['HS256'] })
    if ((payload.sub === 'user' && payload.role === 'user') || (payload.sub === 'admin' && payload.role === 'admin')) return { name: payload.sub, role: payload.role }
    return null
  } catch { return null }
}
export async function deleteSession() { (await cookies()).delete(cookieName) }
