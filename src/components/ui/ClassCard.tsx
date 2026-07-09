"use client"

import { motion } from 'framer-motion'
import { Users, BookOpen } from 'lucide-react'
import Link from 'next/link'
import type { ClassInfo } from '@/types'

interface ClassCardProps {
  cls: ClassInfo
  index: number
}

export default function ClassCard({ cls, index }: ClassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <Link href={`/classes/${cls.id}`} className="block group">
        <div className="relative overflow-hidden rounded-2xl bg-white border border-black/[0.04] hover:border-primary/20 hover:shadow-[0_8px_30px_rgba(245,158,11,0.08)] transition-all duration-300">
          <div className="aspect-[16/9] overflow-hidden bg-gradient-to-br from-primary/10 to-amber-100 relative">
            <img
              src={cls.coverImage}
              alt={cls.name}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-4 left-4">
              <h3 className="text-white font-bold text-[20px] tracking-tight">{cls.name}</h3>
              <p className="text-white/70 text-[13px] mt-1">{cls.motto}</p>
            </div>
          </div>
          <div className="p-5">
            <p className="text-[14px] text-text-secondary leading-relaxed mb-4">{cls.description}</p>
            <div className="flex items-center gap-4 text-[13px] text-text-tertiary">
              <span className="flex items-center gap-1.5">
                <Users size={14} className="text-primary" />
                {cls.studentCount}人
              </span>
              <span className="flex items-center gap-1.5">
                <BookOpen size={14} className="text-primary" />
                {cls.teacherName}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
