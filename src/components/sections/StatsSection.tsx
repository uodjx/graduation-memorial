"use client"

import { motion } from 'framer-motion'
import { Camera, Video, Users, GraduationCap, School, MessageSquare, Heart } from 'lucide-react'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { stats } from '@/data/mock'

const statItems = [
  { label: '张照片', value: stats.totalPhotos, icon: Camera, color: 'text-amber-500' },
  { label: '段视频', value: stats.totalVideos, icon: Video, color: 'text-blue-500' },
  { label: '名学生', value: stats.totalStudents, icon: Users, color: 'text-emerald-500' },
  { label: '位老师', value: stats.totalTeachers, icon: GraduationCap, color: 'text-purple-500' },
  { label: '个班级', value: stats.totalClasses, icon: School, color: 'text-rose-500' },
  { label: '条留言', value: stats.totalMessages, icon: MessageSquare, color: 'text-cyan-500' },
]

export default function StatsSection() {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium text-[14px] tracking-wide uppercase mb-3">数据总览</p>
          <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-text-primary">
            我们的青春印记
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {statItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-center p-6 rounded-2xl bg-page-bg hover:bg-primary/[0.04] transition-colors duration-300"
            >
              <item.icon className={`w-6 h-6 ${item.color} mx-auto mb-3`} />
              <div className="text-[28px] font-bold text-text-primary tracking-tight">
                <AnimatedCounter end={item.value} />
              </div>
              <p className="text-[13px] text-text-tertiary mt-1">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
