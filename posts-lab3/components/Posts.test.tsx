import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import PostCard from './PostCard'
import PostForm from './PostForm'
const post = { id: 1, title: 'Пример поста', body: 'Содержимое примера поста', tags: ['react'], userId: 1, reactions: { likes: 1, dislikes: 0 } }
describe('Карточка поста', () => {
  it('показывает данные поста', () => { render(<PostCard post={post} role="user" pending={false} onEdit={vi.fn()} onDelete={vi.fn()} />); expect(screen.getByText('Пример поста')).toBeInTheDocument(); expect(screen.getByText('Содержимое примера поста')).toBeInTheDocument() })
  it('не показывает удаление пользователю', () => { render(<PostCard post={post} role="user" pending={false} onEdit={vi.fn()} onDelete={vi.fn()} />); expect(screen.queryByRole('button', { name: 'Удалить' })).not.toBeInTheDocument() })
  it('администратор видит удаление и может его вызвать', async () => { const remove = vi.fn(); render(<PostCard post={post} role="admin" pending={false} onEdit={vi.fn()} onDelete={remove} />); await userEvent.click(screen.getByRole('button', { name: 'Удалить' })); expect(remove).toHaveBeenCalledWith(1) })
  it('гость не видит действия изменения', () => { render(<PostCard post={post} role={null} pending={false} onEdit={vi.fn()} onDelete={vi.fn()} />); expect(screen.queryByRole('button', { name: 'Изменить' })).not.toBeInTheDocument() })
})
describe('Форма поста', () => {
  it('показывает ошибки Zod при неверном вводе', async () => { const submit = vi.fn(); render(<PostForm post={null} pending={false} error="" onSubmit={submit} onCancel={vi.fn()} />); await userEvent.click(screen.getByRole('button', { name: 'Сохранить' })); expect(screen.getByText('Заголовок должен содержать не менее 5 символов')).toBeInTheDocument(); expect(screen.getByText('Текст поста должен содержать не менее 10 символов')).toBeInTheDocument(); expect(submit).not.toHaveBeenCalled() })
  it('передаёт корректные данные обработчику', async () => { const submit = vi.fn(), user = userEvent.setup(); render(<PostForm post={null} pending={false} error="" onSubmit={submit} onCancel={vi.fn()} />); await user.type(screen.getByLabelText('Заголовок'), 'Новый заголовок'); await user.type(screen.getByLabelText('Текст'), 'Текст нового поста'); await user.type(screen.getByLabelText('Теги через запятую'), 'react, next'); await user.click(screen.getByRole('button', { name: 'Сохранить' })); expect(submit).toHaveBeenCalledWith({ title: 'Новый заголовок', body: 'Текст нового поста', tags: ['react', 'next'], userId: 1 }) })
  it('показывает ошибку повторяющихся тегов', async () => { const user=userEvent.setup(); render(<PostForm post={post} pending={false} error="" onSubmit={vi.fn()} onCancel={vi.fn()} />); await user.clear(screen.getByLabelText('Теги через запятую')); await user.type(screen.getByLabelText('Теги через запятую'), 'react, React'); await user.click(screen.getByRole('button', { name: 'Сохранить' })); expect(screen.getByText('Теги не должны повторяться')).toBeInTheDocument() })
})
