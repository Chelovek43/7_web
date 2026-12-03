'use client'
import { useState, type FormEvent } from 'react'
import { postDraftSchema } from '../lib/schemas'
import type { Draft, Post } from '../lib/types'
type Props = { post: Post | null; pending: boolean; error: string; onSubmit: (draft: Draft) => void; onCancel: () => void }
export default function PostForm({ post, pending, error, onSubmit, onCancel }: Props) {
  const [title, setTitle] = useState(post?.title ?? '')
  const [body, setBody] = useState(post?.body ?? '')
  const [tags, setTags] = useState(post?.tags.join(', ') ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})
  function submit(event: FormEvent) {
    event.preventDefault()
    const result = postDraftSchema.safeParse({ title, body, tags: tags.split(',').map(tag => tag.trim()).filter(Boolean), userId: post?.userId ?? 1 })
    if (!result.success) {
      const fields: Record<string, string> = {}
      for (const issue of result.error.issues) { const field = String(issue.path[0]); if (!fields[field]) fields[field] = issue.message }
      setErrors(fields); return
    }
    setErrors({}); onSubmit(result.data)
  }
  return <div className="overlay"><form className="dialog" onSubmit={submit} noValidate role="dialog" aria-modal="true" aria-labelledby="form-title">
    <h2 id="form-title">{post ? 'Изменить пост' : 'Новый пост'}</h2>
    <label>Заголовок<input value={title} onChange={event => setTitle(event.target.value)} aria-invalid={!!errors.title} />{errors.title && <span className="field-error" role="alert">{errors.title}</span>}</label>
    <label>Текст<textarea rows={5} value={body} onChange={event => setBody(event.target.value)} aria-invalid={!!errors.body} />{errors.body && <span className="field-error" role="alert">{errors.body}</span>}</label>
    <label>Теги через запятую<input value={tags} onChange={event => setTags(event.target.value)} aria-invalid={!!errors.tags} />{errors.tags && <span className="field-error" role="alert">{errors.tags}</span>}</label>
    {error && <p role="alert" className="error">{error}</p>}
    <button type="button" onClick={onCancel} disabled={pending}>Отмена</button>{' '}<button disabled={pending}>{pending ? 'Сохранение…' : 'Сохранить'}</button>
  </form></div>
}
