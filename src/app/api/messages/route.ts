import { NextResponse } from 'next/server'
import { messages } from '@/data/mock'

export async function GET() {
  return NextResponse.json(messages.filter(m => m.approved))
}

export async function POST(request: Request) {
  const body = await request.json()
  // In production, save to database
  return NextResponse.json({ success: true, message: '留言已提交，等待审核' })
}
