'use server'
import { mutatePost } from '../lib/posts'
import { getSession } from '../lib/auth'
import { postDraftSchema } from '../lib/schemas'
import type { Post } from '../lib/types'

type Result = { ok: true; post: Post | null } | { ok: false; error: string; status: number }
export async function savePost(input: unknown, id?: number): Promise<Result> {
  const viewer = await getSession()
  if (!viewer) return { ok: false, status: 401, error: 'Войдите, чтобы изменять посты.' }
  const result = postDraftSchema.safeParse(input)
  if (!result.success) return { ok: false, status: 400, error: result.error.issues[0]?.message ?? 'Некорректные данные.' }
  if (id !== undefined && (!Number.isSafeInteger(id) || id === 0)) return { ok: false, status: 400, error: 'Некорректный номер поста.' }
  if (id !== undefined && id < 0) return { ok: true, post: null }
  try { return { ok: true, post: await mutatePost(id ? 'PUT' : 'POST', result.data, id) } }
  catch { return { ok: false, status: 502, error: 'Не удалось сохранить пост. Попробуйте ещё раз.' } }
}
export async function removePost(id: number): Promise<{ ok: boolean; error?: string; status?: number }> {
  const viewer = await getSession()
  if (!viewer) return { ok: false, status: 401, error: 'Войдите в систему.' }
  if (viewer.role !== 'admin') return { ok: false, status: 403, error: 'Удалять посты может только администратор.' }
  if (!Number.isSafeInteger(id) || id === 0) return { ok: false, status: 400, error: 'Некорректный номер поста.' }
  if (id < 0) return { ok: true }
  try { await mutatePost('DELETE', undefined, id); return { ok: true } }
  catch { return { ok: false, status: 502, error: 'Не удалось удалить пост. Попробуйте ещё раз.' } }
}
