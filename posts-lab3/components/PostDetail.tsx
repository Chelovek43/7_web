'use client'
import Link from 'next/link'
import { usePostsStore } from '../lib/store'
import type { Post } from '../lib/types'
export default function PostDetail({ initial, id }: { initial: Post | null; id: number }) {
  const { changes, added, deleted } = usePostsStore()
  const post = changes[id] ?? added.find(item => item.id === id) ?? initial
  return <><Link href="/">← К списку</Link>{!post || deleted.includes(id)
    ? <p>Пост не найден или был удалён. Локально созданные посты доступны до обновления страницы.</p>
    : <article className="detail"><h1>{post.title}</h1><p>{post.body}</p><p className="tags">{post.tags.join(' · ')}</p><small>Автор: {post.userId} · Нравится: {post.reactions.likes}</small></article>}
  </>
}
