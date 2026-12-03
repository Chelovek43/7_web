import { NextRequest, NextResponse } from 'next/server'
import { getPosts } from '../../../lib/posts'
import { searchParamsSchema } from '../../../lib/schemas'
export async function GET(req: NextRequest) {
  const params = searchParamsSchema.safeParse({ q: req.nextUrl.searchParams.get('q') ?? '', skip: req.nextUrl.searchParams.get('skip') ?? '0' })
  if (!params.success) return NextResponse.json({ error: 'Некорректные параметры запроса' }, { status: 400 })
  try { return NextResponse.json(await getPosts(params.data.q, params.data.skip)) }
  catch { return NextResponse.json({ error: 'Не удалось загрузить посты' }, { status: 502 }) }
}
