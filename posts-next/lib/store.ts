'use client'
import { create } from 'zustand'
import type { Post } from './types'
type Store = {
  changes: Record<number, Post>
  deleted: number[]
  added: Post[]
  put: (post: Post, isNew: boolean) => void
  remove: (id: number) => void
}
export const usePostsStore = create<Store>(set => ({
  changes: {}, deleted: [], added: [],
  put: (post, isNew) => set(state => isNew
    ? { added: [post, ...state.added] }
    : { changes: { ...state.changes, [post.id]: post }, added: state.added.map(item => item.id === post.id ? post : item) }),
  remove: id => set(state => ({ deleted: [...state.deleted, id], added: state.added.filter(post => post.id !== id) })),
}))
