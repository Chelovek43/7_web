import Link from 'next/link'
import type { Post, Role } from '../lib/types'
type Props = { post: Post; role: Role | null; pending: boolean; onEdit: (post: Post) => void; onDelete: (id: number) => void }
export default function PostCard({ post, role, pending, onEdit, onDelete }: Props) {
  return <article><h2><Link href={`/posts/${post.id}`}>{post.title}</Link></h2><p>{post.body}</p><p className="tags">{post.tags.join(' · ')}</p>
    {role && <div><button disabled={pending} onClick={() => onEdit(post)}>Изменить</button>{' '}{role === 'admin' && <button disabled={pending} onClick={() => onDelete(post.id)}>Удалить</button>}</div>}
  </article>
}
