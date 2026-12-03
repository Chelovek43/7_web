import type { Post } from '../types/post'

export const initialPosts: Post[] = [
  {
    id: 1,
    title: 'His mother had always taught him',
    body: 'His mother had always taught him not to ever think of himself as better than others. He tried to live by this motto.',
    userId: 5,
    tags: ['history', 'american', 'crime'],
    reactions: { likes: 192, dislikes: 25 },
  },
  {
    id: 2,
    title: 'He was an expert but not in a discipline',
    body: 'He was an expert but not in a discipline that anyone could name. He was an expert at reading people.',
    userId: 12,
    tags: ['fiction', 'life'],
    reactions: { likes: 85, dislikes: 3 },
  },
  {
    id: 3,
    title: 'The weather was perfect for a walk',
    body: 'The weather was perfect for a walk, so she decided to take the long way home through the park.',
    userId: 3,
    tags: ['nature', 'life'],
    reactions: { likes: 41, dislikes: 1 },
  },
]