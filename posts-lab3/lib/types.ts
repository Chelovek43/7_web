import type { Draft } from './schemas'
export type { Draft } from './schemas'
export type Post = Draft & { id: number; reactions: { likes: number; dislikes: number } }
export type Page = { posts: Post[]; total: number; skip: number; limit: number }
export type Role = 'user' | 'admin'
export type Viewer = { name: string; role: Role }
