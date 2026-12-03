import { notFound } from 'next/navigation'
import { getPost } from '../../../lib/posts'
import PostDetail from '../../../components/PostDetail'
export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id)
  if (!Number.isSafeInteger(id) || id === 0) notFound()
  const post = id > 0 ? await getPost(id) : null
  if (id > 0 && !post) notFound()
  return <PostDetail id={id} initial={post} />
}
