import { z } from 'zod'
export const postDraftSchema = z.object({
  title: z.string().trim().min(5, 'Заголовок должен содержать не менее 5 символов').max(100, 'Заголовок не длиннее 100 символов'),
  body: z.string().trim().min(10, 'Текст поста должен содержать не менее 10 символов').max(2000, 'Текст не длиннее 2000 символов'),
  tags: z.array(z.string().trim().min(1).max(20, 'Тег не длиннее 20 символов')).max(5, 'Не более 5 тегов').refine(tags => new Set(tags.map(tag => tag.toLowerCase())).size === tags.length, 'Теги не должны повторяться'),
  userId: z.number().int().positive(),
})
export type Draft = z.infer<typeof postDraftSchema>
export const postSchema = postDraftSchema.extend({
  id: z.number().int().positive(),
  reactions: z.object({ likes: z.number(), dislikes: z.number() }),
})
// External posts may have shorter titles or bodies than our creation rules.
export const apiPostSchema = z.object({ id: z.number().int().positive(), title: z.string(), body: z.string(), userId: z.number().int().positive(), tags: z.array(z.string()), reactions: z.object({ likes: z.number(), dislikes: z.number() }) })
export const apiPageSchema = z.object({ posts: z.array(apiPostSchema), total: z.number().int().nonnegative(), skip: z.number().int().nonnegative(), limit: z.number().int().positive() })
export const searchParamsSchema = z.object({ q: z.string().max(100), skip: z.coerce.number().int().nonnegative().max(10000) })
