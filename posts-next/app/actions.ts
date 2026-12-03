'use server'
import { mutatePost } from '../lib/posts'
import type { Draft, Post } from '../lib/types'

type Result = { ok: true; post: Post } | { ok: false; error: string }
export async function savePost(draft: Draft, id?: number): Promise<Result> {
  if (!draft.title.trim() || !draft.body.trim()) return { ok: false, error: 'Заполните заголовок и текст.' }
  try {
    const post = await mutatePost(id ? 'PUT' : 'POST', draft, id)
    return { ok: true, post }
  } catch { return { ok: false, error: 'Не удалось сохранить пост. Попробуйте ещё раз.' } }
}
export async function removePost(id: number): Promise<{ ok: boolean; error?: string }> {
  try { await mutatePost('DELETE', undefined, id); return { ok: true } }
  catch { return { ok: false, error: 'Не удалось удалить пост. Попробуйте ещё раз.' } }
}
