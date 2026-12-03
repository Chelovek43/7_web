import './globals.css'
export const metadata = { title: 'Посты', description: 'Лабораторная работа: посты' }
export default function Layout({ children }: { children: React.ReactNode }) { return <html lang="ru"><body><main>{children}</main></body></html> }
