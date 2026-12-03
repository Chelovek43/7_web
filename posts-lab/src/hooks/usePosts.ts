import { useCallback, useState } from 'react'
import type { Post, PostDraft } from '../types/post'
import { initialPosts } from '../api/posts.mock'

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>(initialPosts)

  const addPost = useCallback((draft: PostDraft) => {
    const newPost: Post = {
      ...draft,
      id: Date.now(),
      reactions: { likes: 0, dislikes: 0 },
    }
    setPosts(prev => [newPost, ...prev])
  }, [])

  const updatePost = useCallback((id: number, draft: PostDraft) => {
    setPosts(prev =>
      prev.map(p => (p.id === id ? { ...p, ...draft } : p))
    )
  }, [])

  const deletePost = useCallback((id: number) => {
    setPosts(prev => prev.filter(p => p.id !== id))
  }, [])

  return { posts, addPost, updatePost, deletePost }
}