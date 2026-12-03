'use client'
import { useActionState } from 'react'
import { login } from '../app/auth-actions'
export default function LoginForm() {
  const [state, action, pending] = useActionState(login, { error: '' })
  return <form action={action} className="login-form"><label>Логин<input name="name" autoComplete="username" required /></label><label>Пароль<input name="password" type="password" autoComplete="current-password" required /></label>{state.error && <p role="alert" className="error">{state.error}</p>}<button disabled={pending}>{pending ? 'Вход…' : 'Войти'}</button></form>
}
