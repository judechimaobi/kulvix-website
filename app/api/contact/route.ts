import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const data = await request.json()
    // In a real app: validate and send email/store in DB
    return NextResponse.json({ ok: true, received: data })
  } catch (err) {
    return NextResponse.json({ ok: false, error: 'invalid-json' }, { status: 400 })
  }
}
