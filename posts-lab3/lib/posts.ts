import 'server-only'
import { z } from 'zod'
import { apiPageSchema, apiPostSchema } from './schemas'
import type { Draft, Page, Post } from './types'
const base = 'https://dummyjson.com/posts'
export async function getPosts(search: string, skip: number): Promise<Page> {
  const url = search ? `${base}/search?q=${encodeURIComponent(search)}&limit=9&skip=${skip}` : `${base}?limit=9&skip=${skip}`
  const res = await fetch(url, { next: { revalidate: 60 } })
  if (!res.ok) throw new Error('Не удалось загрузить посты')
  return apiPageSchema.parse(await res.json())
}
export async function getPost(id: number): Promise<Post | null> {
  const res = await fetch(`${base}/${id}`, { next: { revalidate: 60 } })
  if (res.status === 404) return null
  if (!res.ok) throw new Error('Не удалось загрузить пост')
  return apiPostSchema.parse(await res.json())
}
export async function mutatePost(method: 'POST' | 'PUT' | 'DELETE', draft?: Draft, id?: number): Promise<Post> {
  const res = await fetch(method === 'POST' ? `${base}/add` : `${base}/${id}`, { method, headers: { 'Content-Type': 'application/json' }, body: draft ? JSON.stringify(draft) : undefined, cache: 'no-store' })
  if (!res.ok) throw new Error('Не удалось сохранить изменение')
  const data: unknown = await res.json()
  if (method === 'POST' && draft) {
    const created = z.object({ id: z.number().int().positive() }).parse(data)
    return { ...draft, id: created.id, reactions: { likes: 0, dislikes: 0 } }
  }
  return apiPostSchema.parse(data)
}
