'use client'
import { useState, type FormEvent } from 'react'
import type { Draft, Post } from '../lib/types'

type Props = { post: Post | null; pending: boolean; error: string; onSubmit: (draft: Draft) => void; onCancel: () => void }
export default function PostForm({ post, pending, error, onSubmit, onCancel }: Props) {
  const [title, setTitle] = useState(post?.title ?? '')
  const [body, setBody] = useState(post?.body ?? '')
  const [tags, setTags] = useState(post?.tags.join(', ') ?? '')
  function submit(event: FormEvent) {
    event.preventDefault()
    if (!title.trim() || !body.trim()) return
    onSubmit({ title: title.trim(), body: body.trim(), tags: [...new Set(tags.split(',').map(tag => tag.trim()).filter(Boolean))], userId: post?.userId ?? 1 })
  }
  return <div className="overlay"><form className="dialog" onSubmit={submit} role="dialog" aria-modal="true" aria-labelledby="form-title">
    <h2 id="form-title">{post ? 'Изменить пост' : 'Новый пост'}</h2>
    <label>Заголовок<input required value={title} onChange={event => setTitle(event.target.value)} /></label>
    <label>Текст<textarea required rows={5} value={body} onChange={event => setBody(event.target.value)} /></label>
    <label>Теги через запятую<input value={tags} onChange={event => setTags(event.target.value)} /></label>
    {error && <p role="alert" className="error">{error}</p>}
    <button type="button" onClick={onCancel} disabled={pending}>Отмена</button>{' '}
    <button disabled={pending}>{pending ? 'Сохранение…' : 'Сохранить'}</button>
  </form></div>
}
