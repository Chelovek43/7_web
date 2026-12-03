import { useState, type FormEvent } from 'react'
import type { Post, PostDraft } from '../types/post'

interface Props {
  initial: Post | null
  onSubmit: (draft: PostDraft) => void
  onCancel: () => void
}

export function PostForm({ initial, onSubmit, onCancel }: Props) {
  // Инициализируем стейт прямо из пропсов при первом рендере
  const [title, setTitle] = useState(initial?.title ?? '')
  const [body, setBody] = useState(initial?.body ?? '')
  const [tags, setTags] = useState((initial?.tags ?? []).join(', '))

  const handleSubmit = (e: FormEvent) => {
  e.preventDefault()
  if (!title.trim()) return

  onSubmit({
    title: title.trim(),
    body: body.trim(),
    userId: initial?.userId ?? 1,
    tags: tags.split(',').map(t => t.trim()).filter(Boolean),
  })
}

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-xl font-bold">
        {initial ? 'Редактировать пост' : 'Новый пост'}
      </h2>

      <input
        className="input input-bordered w-full"
        placeholder="Заголовок"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <textarea
        className="textarea textarea-bordered w-full"
        placeholder="Текст"
        rows={4}
        value={body}
        onChange={e => setBody(e.target.value)}
      />

      <input
        className="input input-bordered w-full"
        placeholder="Теги через запятую (например: life, nature)"
        value={tags}
        onChange={e => setTags(e.target.value)}
      />

      <div className="flex justify-end gap-2 pt-2">
        <button type="button" className="btn" onClick={onCancel}>
          Отмена
        </button>
        <button type="submit" className="btn btn-primary">
          {initial ? 'Сохранить' : 'Создать'}
        </button>
      </div>
    </form>
  )
}