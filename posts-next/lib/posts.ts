import 'server-only'
import type { Draft, Page, Post } from './types'
const base = 'https://dummyjson.com/posts'

export async function getPosts(search: string, skip: number): Promise<Page> {
  const url = search ? `${base}/search?q=${encodeURIComponent(search)}&limit=9&skip=${skip}` : `${base}?limit=9&skip=${skip}`
  const res = await fetch(url, { next: { revalidate: 60 } })
  if (!res.ok) throw new Error('Не удалось загрузить посты')
  return res.json()
}

export async function getPost(id: number): Promise<Post | null> {
  const res = await fetch(`${base}/${id}`, { next: { revalidate: 60 } })
  if (res.status === 404) return null
  if (!res.ok) throw new Error('Не удалось загрузить пост')
  return res.json()
}

export async function mutatePost(method: 'POST' | 'PUT' | 'DELETE', draft?: Draft, id?: number): Promise<Post> {
  const res = await fetch(method === 'POST' ? `${base}/add` : `${base}/${id}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: draft ? JSON.stringify(draft) : undefined,
    cache: 'no-store',
  })
  if (!res.ok) throw new Error('Не удалось сохранить изменение')
  return res.json()
}
