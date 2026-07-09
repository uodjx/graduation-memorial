"use client"

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Users, GraduationCap, Search } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PersonCard from '@/components/ui/PersonCard'
import { people, classes } from '@/data/mock'

export default function PeoplePage() {
  const [role, setRole] = useState<'all' | 'student' | 'teacher'>('all')
  const [selectedClass, setSelectedClass] = useState<string>('all')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    return people.filter(p => {
      if (role !== 'all' && p.role !== role) return false
      if (selectedClass !== 'all' && p.classId !== selectedClass) return false
      if (search && !p.name.includes(search)) return false
      return true
    })
  }, [role, selectedClass, search])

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
            <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center mx-auto mb-4">
              <Users className="text-purple-500" size={24} />
            </div>
            <h1 className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-text-primary mb-3">
              人物风采
            </h1>
            <p className="text-text-tertiary text-[16px]">每一位都是独一无二的存在</p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center gap-4 mb-10"
          >
            <div className="relative flex-1 max-w-[300px]">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="text"
                placeholder="搜索姓名..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-black/[0.06] text-[14px] placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all duration-200"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button onClick={() => setRole('all')}
                className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200 ${role === 'all' ? 'bg-primary text-white' : 'bg-white text-text-tertiary border border-black/[0.06]'}`}>
                全部
              </button>
              <button onClick={() => setRole('student')}
                className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200 ${role === 'student' ? 'bg-primary text-white' : 'bg-white text-text-tertiary border border-black/[0.06]'}`}>
                同学
              </button>
              <button onClick={() => setRole('teacher')}
                className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200 ${role === 'teacher' ? 'bg-primary text-white' : 'bg-white text-text-tertiary border border-black/[0.06]'}`}>
                老师
              </button>
            </div>
          </motion.div>

          {/* People Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((person, i) => (
              <PersonCard key={person.id} person={person} index={i} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-text-muted text-[16px]">未找到匹配的人物</p>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  )
}
