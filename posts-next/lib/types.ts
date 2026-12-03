export type Post = {
  id: number
  title: string
  body: string
  userId: number
  tags: string[]
  reactions: { likes: number; dislikes: number }
}
export type Draft = Pick<Post, 'title' | 'body' | 'tags' | 'userId'>
export type Page = { posts: Post[]; total: number; skip: number; limit: number }
