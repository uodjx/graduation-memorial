"use client"

import { motion } from 'framer-motion'
import { Video } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import VideoCard from '@/components/ui/VideoCard'
import { videos } from '@/data/mock'

export default function VideosPage() {
  return (
    <div className="min-h-screen bg-page-bg">
      <Navbar />
      <div className="pt-24 pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-12"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
              <Video className="text-blue-500" size={24} />
            </div>
            <h1 className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-text-primary mb-3">
              精彩视频
            </h1>
            <p className="text-text-tertiary text-[16px]">动态影像，留住时光</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video, i) => (
              <VideoCard key={video.id} video={video} index={i} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
