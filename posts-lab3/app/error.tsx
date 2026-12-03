'use client'
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) { return <div role="alert"><p>Не удалось загрузить страницу.</p><button onClick={reset}>Повторить</button></div> }
