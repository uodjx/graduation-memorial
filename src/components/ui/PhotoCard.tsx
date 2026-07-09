"use client"

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import type { Photo } from '@/types'

interface PhotoCardProps {
  photo: Photo
  index: number
  onClick: () => void
}

export default function PhotoCard({ photo, index, onClick }: PhotoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
      className="group cursor-pointer"
      onClick={onClick}
    >
      <div className="relative overflow-hidden rounded-xl bg-gray-100">
        <img
          src={photo.thumbnail}
          alt={photo.title}
          className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <p className="text-white text-[13px] font-medium truncate">{photo.title}</p>
          <div className="flex items-center gap-1 mt-1">
            <Heart size={12} className="text-white/70" />
            <span className="text-white/70 text-[12px]">{photo.likes}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
