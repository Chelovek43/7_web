'use server'
import { redirect } from 'next/navigation'
import { checkCredentials, createSession, deleteSession } from '../lib/auth'
export async function login(_state: { error: string }, data: FormData) {
  const name = data.get('name'), password = data.get('password')
  if (typeof name !== 'string' || typeof password !== 'string' || name.length > 100 || password.length > 200) return { error: 'Введите логин и пароль.' }
  const viewer = checkCredentials(name, password)
  if (!viewer) return { error: 'Неверный логин или пароль.' }
  await createSession(viewer)
  redirect('/')
}
export async function logout() { await deleteSession(); redirect('/') }
