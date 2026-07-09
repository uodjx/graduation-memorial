"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Send, Image as ImageIcon } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import MessageCard from '@/components/ui/MessageCard'
import { messages } from '@/data/mock'

export default function MessagesPage() {
  const [newMessage, setNewMessage] = useState('')
  const [authorName, setAuthorName] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !authorName.trim()) return
    setSubmitted(true)
    setTimeout(() => {
      setNewMessage('')
      setAuthorName('')
      setSubmitted(false)
    }, 3000)
  }

  const approvedMessages = messages.filter(m => m.approved)

  return (
    <div className="min-h-screen bg-page-bg">
      <Navbar />
      <div className="pt-24 pb-20">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-12"
          >
            <div className="w-12 h-12 rounded-2xl bg-cyan-50 flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="text-cyan-500" size={24} />
            </div>
            <h1 className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-text-primary mb-3">
              毕业留言
            </h1>
            <p className="text-text-tertiary text-[16px]">写下你想说的话，让回忆永不褪色</p>
          </motion.div>

          {/* Write message form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl p-6 border border-black/[0.04] mb-10"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">✨</span>
                </div>
                <h3 className="font-semibold text-[18px] text-text-primary mb-2">留言已提交</h3>
                <p className="text-text-tertiary text-[14px]">感谢你的留言，审核通过后将会显示</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="你的名字"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-page-bg border border-black/[0.04] text-[14px] placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all duration-200"
                    required
                  />
                </div>
                <div className="mb-4">
                  <textarea
                    placeholder="写下你想说的话..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-page-bg border border-black/[0.04] text-[14px] placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all duration-200 resize-none"
                    required
                  />
                </div>
                <div className="flex items-center justify-between">
                  <button type="button" className="flex items-center gap-1.5 text-[13px] text-text-muted hover:text-primary transition-colors duration-200">
                    <ImageIcon size={14} />
                    添加图片
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-[14px] font-medium hover:bg-primary-dark transition-colors duration-200 active:scale-[0.98]"
                  >
                    <Send size={14} />
                    发布留言
                  </button>
                </div>
              </form>
            )}
          </motion.div>

          {/* Messages list */}
          <div className="space-y-4">
            {approvedMessages.map((msg, i) => (
              <MessageCard key={msg.id} message={msg} index={i} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
