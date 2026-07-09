export interface Photo {
  id: string
  title: string
  description?: string
  url: string
  thumbnail: string
  width: number
  height: number
  classId?: string
  tags?: string[]
  likes: number
  createdAt: string
}

export interface Video {
  id: string
  title: string
  description?: string
  url: string
  thumbnail: string
  duration: number
  classId?: string
  likes: number
  createdAt: string
}

export interface Person {
  id: string
  name: string
  avatar: string
  role: 'student' | 'teacher'
  classId?: string
  subject?: string
  bio?: string
  quote?: string
}

export interface ClassInfo {
  id: string
  name: string
  grade: string
  description: string
  coverImage: string
  studentCount: number
  teacherName: string
  motto?: string
}

export interface Message {
  id: string
  author: string
  avatar?: string
  content: string
  images?: string[]
  classId?: string
  likes: number
  approved: boolean
  featured: boolean
  createdAt: string
}

export interface Stats {
  totalPhotos: number
  totalVideos: number
  totalStudents: number
  totalTeachers: number
  totalClasses: number
  totalMessages: number
  totalLikes: number
}
