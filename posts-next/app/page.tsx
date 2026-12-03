import { Suspense } from 'react'
import { getPosts } from '../lib/posts'
import Posts from '../components/Posts'
export const dynamic = 'force-dynamic'
async function Feed() { return <Posts initial={await getPosts('', 0)} /> }
export default function Home() { return <><h1>Посты</h1><Suspense fallback={<div className="skeleton" role="status">Загрузка постов…</div>}><Feed /></Suspense></> }
