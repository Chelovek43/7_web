import { useState } from 'react'
import { usePosts } from './hooks/usePosts'
import { PostList } from './components/PostList'
import { PostForm } from './components/PostForm'
import { Modal } from './components/Modal'
import type { Post } from './types/post'

function App() {
  // Подключаем наш хук с логикой
  const { posts, addPost, updatePost, deletePost } = usePosts()
  
  // Состояние для управления окном (открыто/закрыто)
  const [isOpen, setIsOpen] = useState(false)
  // Состояние: если null — создаем новый, если есть Post — редактируем его
  const [editing, setEditing] = useState<Post | null>(null)

  const openCreate = () => {
    setEditing(null)
    setIsOpen(true)
  }

  const openEdit = (post: Post) => {
    setEditing(post)
    setIsOpen(true)
  }

  const handleSubmit = (draft: Parameters<typeof addPost>[0]) => {
    if (editing) {
      updatePost(editing.id, draft) // Если редактируем
    } else {
      addPost(draft) // Если создаем
    }
    setIsOpen(false) // Закрываем модалку
    setEditing(null)
  }

  return (
    <div className="container mx-auto p-6 max-w-5xl">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Посты</h1>
        <button className="btn btn-primary" onClick={openCreate}>
          + Новый пост
        </button>
      </header>

      <PostList posts={posts} onEdit={openEdit} onDelete={deletePost} />

      <Modal open={isOpen} onClose={() => setIsOpen(false)}>
        <PostForm
          initial={editing}
          onSubmit={handleSubmit}
          onCancel={() => setIsOpen(false)}
        />
      </Modal>
    </div>
  )
}

export default App