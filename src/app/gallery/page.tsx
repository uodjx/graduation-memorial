"use client"

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Camera, Grid3X3, LayoutGrid } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PhotoCard from '@/components/ui/PhotoCard'
import Lightbox from '@/components/ui/Lightbox'
import { photos, classes } from '@/data/mock'

export default function GalleryPage() {
  const [selectedClass, setSelectedClass] = useState<string>('all')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)

  const filteredPhotos = useMemo(() => {
    if (selectedClass === 'all') return photos
    return photos.filter(p => p.classId === selectedClass)
  }, [selectedClass])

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
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Camera className="text-primary" size={24} />
            </div>
            <h1 className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-text-primary mb-3">
              精彩相册
            </h1>
            <p className="text-text-tertiary text-[16px]">记录每一个珍贵瞬间</p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-2 mb-10"
          >
            <button
              onClick={() => setSelectedClass('all')}
              className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200 ${
                selectedClass === 'all'
                  ? 'bg-primary text-white'
                  : 'bg-white text-text-tertiary hover:text-text-primary border border-black/[0.06]'
              }`}
            >
              全部
            </button>
            {classes.map((cls) => (
              <button
                key={cls.id}
                onClick={() => setSelectedClass(cls.id)}
                className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200 ${
                  selectedClass === cls.id
                    ? 'bg-primary text-white'
                    : 'bg-white text-text-tertiary hover:text-text-primary border border-black/[0.06]'
                }`}
              >
                {cls.name}
              </button>
            ))}
          </motion.div>

          {/* Photo Grid */}
          <div className="masonry-grid">
            {filteredPhotos.map((photo, i) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                index={i}
                onClick={() => { setCurrentPhotoIndex(i); setLightboxOpen(true) }}
              />
            ))}
          </div>

          {filteredPhotos.length === 0 && (
            <div className="text-center py-20">
              <p className="text-text-muted text-[16px]">暂无照片</p>
            </div>
          )}
        </div>
      </div>
      <Footer />
      <Lightbox
        photos={filteredPhotos}
        currentIndex={currentPhotoIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={() => setCurrentPhotoIndex((i) => (i + 1) % filteredPhotos.length)}
        onPrev={() => setCurrentPhotoIndex((i) => (i - 1 + filteredPhotos.length) % filteredPhotos.length)}
      />
    </div>
  )
}
