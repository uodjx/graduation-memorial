"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  LayoutDashboard, Image, Video, MessageSquare, Users, Settings,
  CheckCircle, XCircle, Eye, Trash2, BarChart3, Shield, Clock,
  TrendingUp, ArrowUpRight
} from 'lucide-react'
import { photos, videos, messages, stats } from '@/data/mock'

type Tab = 'dashboard' | 'photos' | 'videos' | 'messages' | 'users' | 'settings'

const tabs = [
  { id: 'dashboard' as Tab, label: '仪表盘', icon: LayoutDashboard },
  { id: 'photos' as Tab, label: '照片管理', icon: Image },
  { id: 'videos' as Tab, label: '视频管理', icon: Video },
  { id: 'messages' as Tab, label: '留言审核', icon: MessageSquare },
  { id: 'users' as Tab, label: '用户管理', icon: Users },
  { id: 'settings' as Tab, label: '系统设置', icon: Settings },
]

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard')
  const [loggedIn, setLoggedIn] = useState(false)
  const [password, setPassword] = useState('')

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-page-bg flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-[400px] bg-white rounded-2xl p-8 border border-black/[0.04] shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Shield className="text-primary" size={24} />
          </div>
          <h1 className="text-[20px] font-bold text-text-primary text-center mb-2">管理后台</h1>
          <p className="text-text-tertiary text-[14px] text-center mb-8">请输入管理员密码</p>
          <form onSubmit={(e) => { e.preventDefault(); if (password === 'admin2023') setLoggedIn(true) }}>
            <input
              type="password"
              placeholder="输入密码"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-page-bg border border-black/[0.06] text-[14px] placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 mb-4"
            />
            <button type="submit" className="w-full py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary-dark transition-colors">
              登录
            </button>
            <p className="text-text-muted text-[12px] text-center mt-4">演示密码: admin2023</p>
          </form>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-page-bg flex">
      {/* Sidebar */}
      <aside className="w-[240px] bg-white border-r border-black/[0.04] p-4 hidden lg:block">
        <div className="flex items-center gap-2 mb-8 px-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-sm">郑</span>
          </div>
          <span className="font-semibold text-[14px]">管理后台</span>
        </div>
        <nav className="space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-primary/10 text-primary'
                  : 'text-text-tertiary hover:text-text-primary hover:bg-gray-50'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Mobile tabs */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-black/[0.04] z-50 px-2 py-1">
        <div className="flex items-center justify-around">
          {tabs.slice(0, 5).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg text-[10px] ${
                activeTab === tab.id ? 'text-primary' : 'text-text-muted'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 p-6 lg:p-8 pb-24 lg:pb-8 overflow-auto">
        <div className="max-w-[1000px]">
          <h1 className="text-[24px] font-bold text-text-primary mb-6">
            {tabs.find(t => t.id === activeTab)?.label}
          </h1>

          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'photos' && <PhotoManagement />}
          {activeTab === 'videos' && <VideoManagement />}
          {activeTab === 'messages' && <MessageReview />}
          {activeTab === 'users' && <UserManagement />}
          {activeTab === 'settings' && <SettingsPanel />}
        </div>
      </main>
    </div>
  )
}

function Dashboard() {
  const cards = [
    { label: '总照片', value: stats.totalPhotos, icon: Image, change: '+12', color: 'bg-amber-50 text-amber-600' },
    { label: '总视频', value: stats.totalVideos, icon: Video, change: '+3', color: 'bg-blue-50 text-blue-600' },
    { label: '总留言', value: stats.totalMessages, icon: MessageSquare, change: '+28', color: 'bg-cyan-50 text-cyan-600' },
    { label: '总用户', value: stats.totalStudents + stats.totalTeachers, icon: Users, change: '+5', color: 'bg-purple-50 text-purple-600' },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-5 border border-black/[0.04]"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${card.color} flex items-center justify-center`}>
                <card.icon size={18} />
              </div>
              <span className="flex items-center gap-0.5 text-emerald-500 text-[12px] font-medium">
                <ArrowUpRight size={12} /> {card.change}
              </span>
            </div>
            <p className="text-[24px] font-bold text-text-primary">{card.value.toLocaleString()}</p>
            <p className="text-[13px] text-text-muted mt-1">{card.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Recent activity */}
      <div className="bg-white rounded-xl p-6 border border-black/[0.04]">
        <h3 className="font-semibold text-[16px] text-text-primary mb-4">最近活动</h3>
        <div className="space-y-3">
          {[
            { icon: Image, text: '张明 上传了 3 张照片', time: '5分钟前', color: 'text-amber-500' },
            { icon: MessageSquare, text: '李华 发布了一条留言', time: '12分钟前', color: 'text-cyan-500' },
            { icon: Video, text: '王老师 上传了毕业典礼视频', time: '1小时前', color: 'text-blue-500' },
            { icon: CheckCircle, text: '审核通过了 5 条留言', time: '2小时前', color: 'text-emerald-500' },
            { icon: Users, text: '赵丽 完成了注册', time: '3小时前', color: 'text-purple-500' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
              <item.icon size={16} className={item.color} />
              <p className="text-[14px] text-text-secondary flex-1">{item.text}</p>
              <span className="text-[12px] text-text-muted flex items-center gap-1"><Clock size={10} /> {item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function PhotoManagement() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-text-tertiary text-[14px]">共 {photos.length} 张照片</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {photos.map((photo) => (
          <div key={photo.id} className="group relative aspect-square rounded-xl overflow-hidden bg-gray-100">
            <img src={photo.thumbnail} alt={photo.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <button className="p-2 rounded-full bg-white/20 text-white hover:bg-white/30"><Eye size={16} /></button>
              <button className="p-2 rounded-full bg-white/20 text-white hover:bg-red-500/80"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function VideoManagement() {
  return (
    <div className="space-y-4">
      <p className="text-text-tertiary text-[14px]">共 {videos.length} 个视频</p>
      <div className="space-y-3">
        {videos.map((video) => (
          <div key={video.id} className="flex items-center gap-4 bg-white rounded-xl p-4 border border-black/[0.04]">
            <div className="w-24 aspect-video rounded-lg overflow-hidden bg-gray-100 shrink-0">
              <img src={video.thumbnail} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-[14px] text-text-primary truncate">{video.title}</h3>
              <p className="text-[12px] text-text-muted mt-1">{video.createdAt}</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg hover:bg-gray-50 text-text-muted"><Eye size={16} /></button>
              <button className="p-2 rounded-lg hover:bg-red-50 text-red-400"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function MessageReview() {
  const pending = messages.filter(m => !m.approved)
  return (
    <div className="space-y-4">
      <p className="text-text-tertiary text-[14px]">待审核 {pending.length} 条</p>
      {pending.map((msg) => (
        <div key={msg.id} className="bg-white rounded-xl p-5 border border-black/[0.04]">
          <div className="flex items-center gap-3 mb-3">
            <img src={msg.avatar || ''} alt="" className="w-8 h-8 rounded-full" />
            <span className="font-medium text-[14px]">{msg.author}</span>
            <span className="text-[12px] text-text-muted">{msg.createdAt}</span>
          </div>
          <p className="text-[14px] text-text-secondary mb-4">{msg.content}</p>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-50 text-emerald-600 text-[13px] font-medium hover:bg-emerald-100 transition-colors">
              <CheckCircle size={14} /> 通过
            </button>
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-50 text-red-500 text-[13px] font-medium hover:bg-red-100 transition-colors">
              <XCircle size={14} /> 拒绝
            </button>
          </div>
        </div>
      ))}
      {pending.length === 0 && (
        <div className="text-center py-12">
          <CheckCircle className="text-emerald-500 mx-auto mb-3" size={32} />
          <p className="text-text-muted">所有留言已审核</p>
        </div>
      )}
    </div>
  )
}

function UserManagement() {
  return (
    <div className="bg-white rounded-xl border border-black/[0.04] overflow-hidden">
      <div className="p-4 border-b border-black/[0.04]">
        <p className="text-[14px] text-text-tertiary">共 {stats.totalStudents + stats.totalTeachers} 名用户</p>
      </div>
      <div className="divide-y divide-black/[0.04]">
        {['张明', '李华', '王老师', '赵丽', '刘强'].map((name, i) => (
          <div key={i} className="flex items-center gap-3 p-4">
            <img src={`https://api.dicebear.com/7.x/thumbs/svg?seed=${name}`} alt="" className="w-10 h-10 rounded-full" />
            <div className="flex-1">
              <p className="font-medium text-[14px]">{name}</p>
              <p className="text-[12px] text-text-muted">{i < 3 ? '九年级一班' : '九年级二班'}</p>
            </div>
            <span className="px-2 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[11px] font-medium">正常</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function SettingsPanel() {
  return (
    <div className="space-y-6">
      {[
        { label: '自动审核', desc: '新上传的内容自动通过审核', defaultOn: false },
        { label: '允许匿名留言', desc: '未登录用户也可以留言', defaultOn: true },
        { label: '邮件通知', desc: '有新内容时发送邮件通知管理员', defaultOn: true },
        { label: '维护模式', desc: '开启后网站显示维护页面', defaultOn: false },
      ].map((setting, i) => (
        <div key={i} className="flex items-center justify-between bg-white rounded-xl p-5 border border-black/[0.04]">
          <div>
            <p className="font-medium text-[14px] text-text-primary">{setting.label}</p>
            <p className="text-[13px] text-text-muted mt-0.5">{setting.desc}</p>
          </div>
          <button className={`w-11 h-6 rounded-full transition-colors duration-200 ${setting.defaultOn ? 'bg-primary' : 'bg-gray-200'} relative`}>
            <div className={`w-5 h-5 rounded-full bg-white shadow-sm absolute top-0.5 transition-transform duration-200 ${setting.defaultOn ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
          </button>
        </div>
      ))}
    </div>
  )
}
