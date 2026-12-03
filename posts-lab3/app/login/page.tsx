import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getSession } from '../../lib/auth'
import LoginForm from '../../components/LoginForm'
export default async function LoginPage() {
  if (await getSession()) redirect('/')
  return <><Link href="/">← К списку</Link><h1>Вход</h1><p>Введите данные учебной учётной записи.</p><LoginForm /></>
}
