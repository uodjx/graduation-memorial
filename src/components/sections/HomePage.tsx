"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Camera, Video, Users, MessageSquare, School } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import StatsSection from '@/components/sections/StatsSection'
import PhotoCard from '@/components/ui/PhotoCard'
import VideoCard from '@/components/ui/VideoCard'
import ClassCard from '@/components/ui/ClassCard'
import MessageCard from '@/components/ui/MessageCard'
import Lightbox from '@/components/ui/Lightbox'
import { photos, videos, classes, messages } from '@/data/mock'
import { useState } from 'react'

export default function HomePage() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)

  return (
    <div className="min-h-screen bg-page-bg">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-text-primary">
        <div className="absolute inset-0">
          <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] rounded-full bg-primary/[0.06] blur-[150px]" />
          <div className="absolute bottom-[10%] right-[5%] w-[400px] h-[400px] rounded-full bg-amber-300/[0.04] blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-primary font-medium text-[14px] tracking-[0.1em] uppercase mb-6">
              乐陵市郑店中学 · 2023级
            </p>
            <h1 className="text-[clamp(2.5rem,8vw,5rem)] font-bold text-white leading-[1.05] tracking-[-0.04em] mb-6">
              青春不散场
            </h1>
            <p className="text-white/50 text-[clamp(1rem,2vw,1.25rem)] max-w-[600px] mx-auto leading-relaxed mb-10">
              三年时光，264名同学，36位老师，6个班级。
              <br />
              每一个瞬间都值得被永远珍藏。
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-medium text-[15px] hover:bg-primary-dark transition-colors duration-200 active:scale-[0.98]"
            >
              <Camera size={16} />
              浏览相册
            </Link>
            <Link
              href="/messages"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.06] text-white/70 font-medium text-[15px] border border-white/[0.08] hover:bg-white/[0.1] hover:text-white/90 transition-all duration-200 active:scale-[0.98]"
            >
              <MessageSquare size={16} />
              写留言
            </Link>
          </motion.div>

          {/* Floating photo grid */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-16 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 max-w-[900px] mx-auto"
          >
            {photos.slice(0, 16).map((photo, i) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1 + i * 0.05 }}
                className="aspect-square rounded-lg overflow-hidden opacity-60 hover:opacity-100 transition-opacity duration-300"
              >
                <img src={photo.thumbnail} alt="" className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2"
          >
            <div className="w-1 h-2 rounded-full bg-white/40" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats */}
      <StatsSection />

      {/* Featured Photos */}
      <section className="py-20 sm:py-28 bg-page-bg">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <p className="text-primary font-medium text-[14px] tracking-wide uppercase mb-3">精彩瞬间</p>
              <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-text-primary">
                青春岁月
              </h2>
            </div>
            <Link href="/gallery" className="hidden sm:flex items-center gap-1 text-[14px] text-text-tertiary hover:text-primary transition-colors duration-200">
              查看全部 <ArrowRight size={14} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {photos.slice(0, 8).map((photo, i) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                index={i}
                onClick={() => { setCurrentPhotoIndex(i); setLightboxOpen(true) }}
              />
            ))}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <Link href="/gallery" className="inline-flex items-center gap-1 text-[14px] text-primary font-medium">
              查看全部 <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Videos */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <p className="text-primary font-medium text-[14px] tracking-wide uppercase mb-3">影像记忆</p>
              <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-text-primary">
                精彩视频
              </h2>
            </div>
            <Link href="/videos" className="hidden sm:flex items-center gap-1 text-[14px] text-text-tertiary hover:text-primary transition-colors duration-200">
              查看全部 <ArrowRight size={14} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.slice(0, 3).map((video, i) => (
              <VideoCard key={video.id} video={video} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Classes */}
      <section className="py-20 sm:py-28 bg-page-bg">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-12"
          >
            <p className="text-primary font-medium text-[14px] tracking-wide uppercase mb-3">我们的班级</p>
            <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-text-primary">
              六个温暖的集体
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {classes.map((cls, i) => (
              <ClassCard key={cls.id} cls={cls} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Messages */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <p className="text-primary font-medium text-[14px] tracking-wide uppercase mb-3">心声传递</p>
              <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-text-primary">
                毕业留言
              </h2>
            </div>
            <Link href="/messages" className="hidden sm:flex items-center gap-1 text-[14px] text-text-tertiary hover:text-primary transition-colors duration-200">
              查看全部 <ArrowRight size={14} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {messages.filter(m => m.approved).slice(0, 4).map((msg, i) => (
              <MessageCard key={msg.id} message={msg} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 bg-text-primary relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-[30%] left-[20%] w-[400px] h-[400px] rounded-full bg-primary/[0.06] blur-[120px]" />
        </div>
        <div className="relative z-10 max-w-[600px] mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-[clamp(1.5rem,4vw,2.5rem)] font-bold text-white tracking-tight mb-4">
              分享你的回忆
            </h2>
            <p className="text-white/50 text-[16px] leading-relaxed mb-8">
              每一张照片、每一段文字，都是青春最珍贵的注脚。
            </p>
            <Link
              href="/upload"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-colors duration-200 active:scale-[0.98]"
            >
              上传回忆
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />

      <Lightbox
        photos={photos}
        currentIndex={currentPhotoIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={() => setCurrentPhotoIndex((i) => (i + 1) % photos.length)}
        onPrev={() => setCurrentPhotoIndex((i) => (i - 1 + photos.length) % photos.length)}
      />
    </div>
  )
}
