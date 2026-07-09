"use client"

import { motion } from 'framer-motion'
import { Heart, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import type { Message } from '@/types'

interface MessageCardProps {
  message: Message
  index: number
}

export default function MessageCard({ message, index }: MessageCardProps) {
  const [liked, setLiked] = useState(false)
  const [likes, setLikes] = useState(message.likes)

  const handleLike = () => {
    setLiked(!liked)
    setLikes(liked ? likes - 1 : likes + 1)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
      className={`bg-white rounded-2xl p-6 border transition-all duration-300 ${
        message.featured
          ? 'border-primary/20 shadow-[0_4px_20px_rgba(245,158,11,0.08)]'
          : 'border-black/[0.04] hover:border-black/[0.08]'
      }`}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100">
          <img src={message.avatar || `https://api.dicebear.com/7.x/thumbs/svg?seed=${message.author}`} alt={message.author} className="w-full h-full object-cover" />
        </div>
        <div>
          <p className="font-medium text-[14px] text-text-primary">{message.author}</p>
          <p className="text-[12px] text-text-muted">{message.createdAt}</p>
        </div>
        {message.featured && (
          <span className="ml-auto px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-medium">
            精选
          </span>
        )}
      </div>
      <p className="text-[15px] text-text-secondary leading-[1.8]">{message.content}</p>
      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-black/[0.04]">
        <button
          onClick={handleLike}
          className={`flex items-center gap-1.5 text-[13px] transition-colors duration-200 ${
            liked ? 'text-red-500' : 'text-text-muted hover:text-red-400'
          }`}
        >
          <Heart size={14} fill={liked ? 'currentColor' : 'none'} />
          {likes}
        </button>
        <button className="flex items-center gap-1.5 text-[13px] text-text-muted hover:text-primary transition-colors duration-200">
          <MessageCircle size={14} />
          回复
        </button>
      </div>
    </motion.div>
  )
}
