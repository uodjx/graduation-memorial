"use client"

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, ImagePlus, Video, X, Check, CloudUpload } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

type UploadType = 'photo' | 'video'
type UploadStatus = 'idle' | 'uploading' | 'done'

export default function UploadPage() {
  const [uploadType, setUploadType] = useState<UploadType>('photo')
  const [files, setFiles] = useState<File[]>([])
  const [previews, setPreviews] = useState<string[]>([])
  const [status, setStatus] = useState<UploadStatus>('idle')
  const [progress, setProgress] = useState(0)
  const [dragging, setDragging] = useState(false)

  const handleFiles = useCallback((newFiles: FileList | File[]) => {
    const fileArray = Array.from(newFiles)
    setFiles(prev => [...prev, ...fileArray])
    fileArray.forEach(file => {
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreviews(prev => [...prev, e.target?.result as string])
      }
      reader.readAsDataURL(file)
    })
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    if (e.dataTransfer.files.length > 0) handleFiles(e.dataTransfer.files)
  }, [handleFiles])

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index))
    setPreviews(prev => prev.filter((_, i) => i !== index))
  }

  const handleUpload = async () => {
    if (files.length === 0) return
    setStatus('uploading')
    // Simulate upload
    for (let i = 0; i <= 100; i += 2) {
      await new Promise(r => setTimeout(r, 30))
      setProgress(i)
    }
    setStatus('done')
    setTimeout(() => {
      setFiles([])
      setPreviews([])
      setStatus('idle')
      setProgress(0)
    }, 3000)
  }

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
            <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center mx-auto mb-4">
              <CloudUpload className="text-rose-500" size={24} />
            </div>
            <h1 className="text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-text-primary mb-3">
              上传回忆
            </h1>
            <p className="text-text-tertiary text-[16px]">分享你的珍贵照片和视频</p>
          </motion.div>

          {/* Type selector */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <button onClick={() => setUploadType('photo')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[14px] font-medium transition-all duration-200 ${uploadType === 'photo' ? 'bg-primary text-white' : 'bg-white text-text-tertiary border border-black/[0.06]'}`}>
              <ImagePlus size={16} /> 照片
            </button>
            <button onClick={() => setUploadType('video')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[14px] font-medium transition-all duration-200 ${uploadType === 'video' ? 'bg-primary text-white' : 'bg-white text-text-tertiary border border-black/[0.06]'}`}>
              <Video size={16} /> 视频
            </button>
          </div>

          {/* Drop zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${dragging ? 'border-primary bg-primary/[0.04]' : 'border-black/[0.1] bg-white'}`}
          >
            <input
              type="file"
              accept={uploadType === 'photo' ? 'image/*' : 'video/*'}
              multiple
              onChange={(e) => e.target.files && handleFiles(e.target.files)}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            <Upload className="mx-auto mb-4 text-text-muted" size={32} />
            <p className="font-medium text-text-primary text-[16px] mb-1">
              拖拽{uploadType === 'photo' ? '照片' : '视频'}到这里，或点击选择
            </p>
            <p className="text-text-muted text-[13px]">
              支持 {uploadType === 'photo' ? 'JPG、PNG、WebP' : 'MP4、MOV'} 格式
            </p>
          </div>

          {/* Preview */}
          <AnimatePresence>
            {previews.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6"
              >
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {previews.map((preview, i) => (
                    <div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 group">
                      {uploadType === 'photo' ? (
                        <img src={preview} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <video src={preview} className="w-full h-full object-cover" />
                      )}
                      <button
                        onClick={() => removeFile(i)}
                        className="absolute top-2 right-2 p-1 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Upload button */}
                <div className="mt-6">
                  {status === 'uploading' && (
                    <div className="mb-4">
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <p className="text-[13px] text-text-muted mt-2 text-center">{progress}%</p>
                    </div>
                  )}
                  {status === 'done' ? (
                    <div className="text-center p-4 rounded-xl bg-emerald-50">
                      <Check className="text-emerald-500 mx-auto mb-2" size={24} />
                      <p className="text-emerald-600 font-medium text-[14px]">上传成功！审核通过后将会显示</p>
                    </div>
                  ) : (
                    <button
                      onClick={handleUpload}
                      disabled={status === 'uploading'}
                      className="w-full py-3 rounded-xl bg-primary text-white font-medium text-[15px] hover:bg-primary-dark transition-colors duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {status === 'uploading' ? '上传中...' : `上传 ${files.length} 个文件`}
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <Footer />
    </div>
  )
}
