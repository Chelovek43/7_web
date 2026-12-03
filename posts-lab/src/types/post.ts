export interface Post {
  id: number
  title: string
  body: string
  userId: number
  tags: string[]
  reactions: { likes: number; dislikes: number }
}

// Тип для создания/редактирования (без id и реакций)
export type PostDraft = Omit<Post, 'id' | 'reactions'>