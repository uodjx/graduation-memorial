import Link from 'next/link'
import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-text-primary text-white/70">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-sm">郑</span>
              </div>
              <span className="font-semibold text-white">郑店中学2023级</span>
            </div>
            <p className="text-[14px] leading-relaxed text-white/50">
              数字毕业纪念馆 · 珍藏青春记忆
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4 text-[14px]">快速导航</h3>
            <div className="flex flex-col gap-2">
              {['相册', '视频', '班级', '人物', '留言'].map((item) => (
                <Link key={item} href={`/${item === '相册' ? 'gallery' : item === '视频' ? 'videos' : item === '班级' ? 'classes' : item === '人物' ? 'people' : 'messages'}`}
                  className="text-[14px] text-white/50 hover:text-primary transition-colors duration-200">
                  {item}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4 text-[14px]">关于我们</h3>
            <p className="text-[14px] text-white/50 leading-relaxed">
              乐陵市郑店中学2023级毕业纪念馆，记录我们共同走过的青春岁月。每一张照片、每一段视频，都是最珍贵的回忆。
            </p>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-white/30">
            © 2024 乐陵市郑店中学2023级 · 毕业纪念馆
          </p>
          <p className="text-[13px] text-white/30 flex items-center gap-1">
            用 <Heart size={12} className="text-primary" /> 铸造
          </p>
        </div>
      </div>
    </footer>
  )
}
