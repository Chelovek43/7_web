import type { Post } from '../types/post'
import { PostCard } from './PostCard'

interface Props {
  posts: Post[]
  onEdit: (post: Post) => void
  onDelete: (id: number) => void
}

export function PostList({ posts, onEdit, onDelete }: Props) {
  if (posts.length === 0) {
    return (
      <p className="text-center opacity-60 py-10">
        Постов пока нет. Нажмите «Новый пост», чтобы создать.
      </p>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {posts.map(post => (
        <PostCard
          key={post.id}
          post={post}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}