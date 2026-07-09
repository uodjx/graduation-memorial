"use client"

import { motion } from 'framer-motion'
import { Play, Clock } from 'lucide-react'
import type { Video } from '@/types'

function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

interface VideoCardProps {
  video: Video
  index: number
}

export default function VideoCard({ video, index }: VideoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-xl bg-gray-100 aspect-video">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-white/90 backdrop-blur flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Play size={24} className="text-text-primary ml-1" fill="currentColor" />
          </div>
        </div>
        <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-md bg-black/70 text-white text-[12px]">
          <Clock size={10} />
          {formatDuration(video.duration)}
        </div>
      </div>
      <div className="mt-3">
        <h3 className="font-semibold text-[15px] text-text-primary group-hover:text-primary transition-colors duration-200">
          {video.title}
        </h3>
        <p className="text-[13px] text-text-tertiary mt-1">{video.description}</p>
      </div>
    </motion.div>
  )
}
