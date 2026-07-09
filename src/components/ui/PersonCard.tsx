"use client"

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import type { Person } from '@/types'

interface PersonCardProps {
  person: Person
  index: number
}

export default function PersonCard({ person, index }: PersonCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
      className="group bg-white rounded-2xl p-6 border border-black/[0.04] hover:border-primary/20 hover:shadow-[0_8px_30px_rgba(245,158,11,0.08)] transition-all duration-300"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-100 ring-2 ring-primary/10 group-hover:ring-primary/30 transition-all duration-300">
          <img src={person.avatar} alt={person.name} className="w-full h-full object-cover" />
        </div>
        <div>
          <h3 className="font-semibold text-[16px] text-text-primary">{person.name}</h3>
          <p className="text-[13px] text-text-tertiary">
            {person.role === 'teacher' ? `${person.subject}老师` : person.classId?.replace('class-', '九年级')?.replace('class-', '') + '班'}
          </p>
        </div>
      </div>
      {person.bio && (
        <p className="text-[14px] text-text-secondary leading-relaxed mb-3">{person.bio}</p>
      )}
      {person.quote && (
        <div className="flex items-start gap-2 p-3 rounded-xl bg-primary/[0.04]">
          <Quote size={14} className="text-primary mt-0.5 shrink-0" />
          <p className="text-[13px] text-text-tertiary italic">{person.quote}</p>
        </div>
      )}
    </motion.div>
  )
}
