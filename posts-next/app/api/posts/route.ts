import { NextRequest, NextResponse } from 'next/server'
import { getPosts } from '../../../lib/posts'
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q') ?? ''
  const rawSkip = req.nextUrl.searchParams.get('skip') ?? '0'
  const skip = Number(rawSkip)
  if (!Number.isSafeInteger(skip) || skip < 0) return NextResponse.json({ error: 'Некорректный параметр skip' }, { status: 400 })
  try { return NextResponse.json(await getPosts(q, skip)) }
  catch { return NextResponse.json({ error: 'Не удалось загрузить посты' }, { status: 502 }) }
}
