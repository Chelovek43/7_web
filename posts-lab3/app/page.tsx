import { Suspense } from 'react'
import Link from 'next/link'
import { getPosts } from '../lib/posts'
import { getSession } from '../lib/auth'
import { logout } from './auth-actions'
import Posts from '../components/Posts'
export const dynamic = 'force-dynamic'
async function Feed() { const [page, viewer] = await Promise.all([getPosts('', 0), getSession()]); return <Posts initial={page} viewer={viewer} /> }
async function Account() { const viewer = await getSession(); return <div className="account">{viewer ? <><span>Вы вошли: {viewer.name} ({viewer.role === 'admin' ? 'администратор' : 'пользователь'})</span><form action={logout}><button>Выйти</button></form></> : <><span>Вы не вошли в систему</span><Link href="/login">Войти</Link></>}</div> }
export default function Home() { return <><h1>Посты</h1><Suspense fallback={<p>Проверка сеанса…</p>}><Account /></Suspense><Suspense fallback={<div className="skeleton" role="status">Загрузка постов…</div>}><Feed /></Suspense></> }
