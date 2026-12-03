import type { Post } from '../types/post'

interface Props {
  post: Post
  onEdit: (post: Post) => void
  onDelete: (id: number) => void
}

export function PostCard({ post, onEdit, onDelete }: Props) {
  return (
    <article className="card bg-base-100 shadow-md">
      <div className="card-body">
        <h2 className="card-title">{post.title}</h2>
        <p className="line-clamp-3">{post.body}</p>

        <div className="flex flex-wrap gap-1 my-2">
          {post.tags.map(tag => (
            <span key={tag} className="badge badge-outline">
              {tag}
            </span>
          ))}
        </div>

        <div className="card-actions justify-end gap-2 mt-2">
          <button
            className="btn btn-sm btn-warning"
            onClick={() => onEdit(post)}
          >
            Изменить
          </button>
          <button
            className="btn btn-sm btn-error"
            onClick={() => onDelete(post.id)}
          >
            Удалить
          </button>
        </div>
      </div>
    </article>
  )
}