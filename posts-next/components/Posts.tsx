'use client'
import { useState, useTransition, type FormEvent } from 'react'
import { savePost, removePost } from '../app/actions'
import { usePostsStore } from '../lib/store'
import type { Draft, Page, Post } from '../lib/types'
import PostCard from './PostCard'
import PostForm from './PostForm'

let nextLocalId = -Date.now()

export default function Posts({ initial }: { initial: Page }) {
  const [page, setPage] = useState(initial)
  const [query, setQuery] = useState('')
  const [activeQuery, setActiveQuery] = useState('')
  const [busy, setBusy] = useState(false)
  const [loadError, setLoadError] = useState('')
  const [mutationError, setMutationError] = useState('')
  const [formError, setFormError] = useState('')
  const [editing, setEditing] = useState<Post | null | undefined>(undefined)
  const [pending, startTransition] = useTransition()
  const { changes, deleted, added, put, remove } = usePostsStore()

  async function load(q: string, skip: number) {
    setBusy(true)
    setLoadError('')
    try {
      const res = await fetch(`/api/posts?q=${encodeURIComponent(q)}&skip=${skip}`)
      if (!res.ok) throw new Error()
      setPage(await res.json())
      setActiveQuery(q)
    } catch { setLoadError('Не удалось загрузить посты. Попробуйте ещё раз.') }
    finally { setBusy(false) }
  }
  function search(event: FormEvent) { event.preventDefault(); void load(query, 0) }
  function open(post: Post | null) { setFormError(''); setEditing(post) }
  function submit(draft: Draft) {
    setFormError('')
    startTransition(async () => {
      // DummyJSON does not actually store newly created posts. Later edits to
      // such posts therefore live in the store until the page is reloaded.
      if (editing && editing.id < 0) {
        put({ ...editing, ...draft }, false)
        setEditing(undefined)
        return
      }
      const result = await savePost(draft, editing?.id)
      if (!result.ok) { setFormError(result.error); return }
      const post: Post = editing
        ? { ...editing, ...result.post, ...draft }
        : { ...draft, id: nextLocalId--, reactions: { likes: 0, dislikes: 0 } }
      put(post, !editing)
      setEditing(undefined)
    })
  }
  function del(id: number) {
    setMutationError('')
    startTransition(async () => {
      if (id > 0) {
        const result = await removePost(id)
        if (!result.ok) { setMutationError(result.error ?? 'Не удалось удалить пост.'); return }
      }
      remove(id)
    })
  }
  const local = page.skip === 0 ? added.filter(post => !activeQuery || `${post.title} ${post.body}`.toLowerCase().includes(activeQuery.toLowerCase())) : []
  const list = [...local, ...page.posts.map(post => changes[post.id] ?? post)]
    .filter((post, index, all) => !deleted.includes(post.id) && all.findIndex(item => item.id === post.id) === index)
  const first = page.total ? page.skip + 1 : 0
  const last = Math.min(page.skip + page.limit, page.total)

  return <>
    <div className="toolbar"><form onSubmit={search}><input aria-label="Поиск постов" value={query} onChange={event => setQuery(event.target.value)} placeholder="Поиск постов" /><button disabled={busy}>Найти</button></form><button onClick={() => open(null)}>+ Новый пост</button></div>
    <p className="note">DummyJSON имитирует изменения: после обновления страницы исходные данные вернутся.</p>
    {busy && <p role="status">Обновление списка…</p>}
    {loadError && <p role="alert" className="error">{loadError} <button onClick={() => void load(query, page.skip)}>Повторить</button></p>}
    {mutationError && <p role="alert" className="error">{mutationError}</p>}
    {pending && editing === undefined && <p role="status">Удаление поста…</p>}
    {list.length === 0 && !busy && !loadError && <p>Посты не найдены.</p>}
    <div className="grid" aria-busy={busy}>{list.map(post => <PostCard key={post.id} post={post} pending={pending} onEdit={open} onDelete={del} />)}</div>
    <nav aria-label="Страницы"><button disabled={busy || page.skip === 0} onClick={() => void load(activeQuery, Math.max(0, page.skip - page.limit))}>Назад</button><span>{first}–{last} из {page.total}</span><button disabled={busy || page.skip + page.limit >= page.total} onClick={() => void load(activeQuery, page.skip + page.limit)}>Вперёд</button></nav>
    {editing !== undefined && <PostForm post={editing} pending={pending} error={formError} onSubmit={submit} onCancel={() => setEditing(undefined)} />}
  </>
}
