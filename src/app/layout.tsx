import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "乐陵市郑店中学2023级毕业纪念馆",
  description: "数字毕业纪念馆 · 珍藏青春记忆 · 乐陵市郑店中学2023级",
  keywords: "毕业纪念,郑店中学,2023级,青春回忆,数字纪念馆",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
