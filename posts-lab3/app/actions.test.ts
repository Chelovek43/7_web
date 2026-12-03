import { beforeEach, describe, expect, it, vi } from 'vitest'
vi.mock('../lib/auth', () => ({ getSession: vi.fn() }))
vi.mock('../lib/posts', () => ({ mutatePost: vi.fn() }))
import { getSession } from '../lib/auth'
import { mutatePost } from '../lib/posts'
import { removePost, savePost } from './actions'
const draft = { title: 'Хороший заголовок', body: 'Достаточно длинный текст', userId: 1, tags: [] }
beforeEach(() => { vi.resetAllMocks() })
describe('Серверные проверки прав', () => {
  it('отказывает гостю в создании и удалении', async () => {
    vi.mocked(getSession).mockResolvedValue(null)
    expect(await savePost(draft)).toMatchObject({ ok: false, status: 401 })
    expect(await removePost(1)).toMatchObject({ ok: false, status: 401 })
    expect(mutatePost).not.toHaveBeenCalled()
  })
  it('отказывает пользователю в удалении', async () => {
    vi.mocked(getSession).mockResolvedValue({ name: 'user', role: 'user' })
    expect(await removePost(1)).toMatchObject({ ok: false, status: 403 })
    expect(mutatePost).not.toHaveBeenCalled()
  })
  it('проверяет данные на сервере', async () => {
    vi.mocked(getSession).mockResolvedValue({ name: 'user', role: 'user' })
    expect(await savePost({ ...draft, title: 'x' })).toMatchObject({ ok: false, status: 400 })
    expect(mutatePost).not.toHaveBeenCalled()
  })
  it('разрешает администратору удаление', async () => {
    vi.mocked(getSession).mockResolvedValue({ name: 'admin', role: 'admin' })
    vi.mocked(mutatePost).mockResolvedValue({ ...draft, id: 1, reactions: { likes: 0, dislikes: 0 } })
    expect(await removePost(1)).toMatchObject({ ok: true })
    expect(mutatePost).toHaveBeenCalledWith('DELETE', undefined, 1)
  })
})
