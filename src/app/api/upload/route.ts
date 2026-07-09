import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const formData = await request.formData()
  const files = formData.getAll('files')
  
  // In production: save to storage, generate thumbnails, etc.
  return NextResponse.json({
    success: true,
    message: `${files.length} 个文件上传成功，等待审核`,
    count: files.length,
  })
}
