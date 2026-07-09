import type { Photo, Video, Person, ClassInfo, Message, Stats } from '@/types'

export const classes: ClassInfo[] = [
  { id: 'class-1', name: '九年级一班', grade: '2023级', description: '团结奋进，追求卓越。我们是最棒的集体！', coverImage: '/images/class-1.jpg', studentCount: 45, teacherName: '王老师', motto: '厚德博学，求实创新' },
  { id: 'class-2', name: '九年级二班', grade: '2023级', description: '勤奋好学，积极向上。每一天都在进步！', coverImage: '/images/class-2.jpg', studentCount: 43, teacherName: '李老师', motto: '志存高远，脚踏实地' },
  { id: 'class-3', name: '九年级三班', grade: '2023级', description: '青春飞扬，梦想起航。未来由我们书写！', coverImage: '/images/class-3.jpg', studentCount: 44, teacherName: '张老师', motto: '博学笃行，与时俱进' },
  { id: 'class-4', name: '九年级四班', grade: '2023级', description: '携手并肩，共创辉煌。友谊地久天长！', coverImage: '/images/class-4.jpg', studentCount: 42, teacherName: '赵老师', motto: '自强不息，厚德载物' },
  { id: 'class-5', name: '九年级五班', grade: '2023级', description: '勇于探索，敢于创新。我们无所畏惧！', coverImage: '/images/class-5.jpg', studentCount: 46, teacherName: '刘老师', motto: '知行合一，止于至善' },
  { id: 'class-6', name: '九年级六班', grade: '2023级', description: '热爱生活，珍惜时光。青春不留遗憾！', coverImage: '/images/class-6.jpg', studentCount: 44, teacherName: '陈老师', motto: '学以致用，全面发展' },
]

export const photos: Photo[] = Array.from({ length: 24 }, (_, i) => ({
  id: `photo-${i + 1}`,
  title: ['运动会精彩瞬间', '课堂上的专注', '课间十分钟', '文艺汇演', '军训回忆', '春游踏青', '毕业合影', '实验室探索'][i % 8],
  description: '那些年，我们一起走过的青春岁月',
  url: `https://picsum.photos/seed/grad${i + 1}/800/600`,
  thumbnail: `https://picsum.photos/seed/grad${i + 1}/400/300`,
  width: 800,
  height: 600 + (i % 3) * 100,
  classId: `class-${(i % 6) + 1}`,
  tags: ['校园', '青春'],
  likes: Math.floor(Math.random() * 50) + 10,
  createdAt: `2024-0${(i % 9) + 1}-${String((i % 28) + 1).padStart(2, '0')}`,
}))

export const videos: Video[] = Array.from({ length: 8 }, (_, i) => ({
  id: `video-${i + 1}`,
  title: ['毕业典礼全程回顾', '运动会精彩集锦', '文艺晚会精选', '军训日记', '校园航拍', '课堂花絮', '同学采访', '老师寄语'][i],
  description: '记录那些珍贵的时刻',
  url: '#',
  thumbnail: `https://picsum.photos/seed/vid${i + 1}/1280/720`,
  duration: [245, 180, 320, 150, 90, 200, 280, 160][i],
  classId: `class-${(i % 6) + 1}`,
  likes: Math.floor(Math.random() * 100) + 20,
  createdAt: `2024-0${(i % 6) + 1}-15`,
}))

const firstNames = ['张', '李', '王', '赵', '刘', '陈', '杨', '黄', '周', '吴']
const lastNames = ['明', '华', '强', '伟', '芳', '娜', '秀英', '敏', '静', '磊', '洋', '勇', '艳', '杰', '娟']

export const people: Person[] = [
  ...Array.from({ length: 30 }, (_, i) => ({
    id: `student-${i + 1}`,
    name: `${firstNames[i % 10]}${lastNames[i % 15]}`,
    avatar: `https://api.dicebear.com/7.x/thumbs/svg?seed=student${i + 1}`,
    role: 'student' as const,
    classId: `class-${(i % 6) + 1}`,
    bio: '热爱学习，积极向上，喜欢和同学们一起度过美好时光',
    quote: ['愿我们前程似锦', '青春不散场', '感恩遇见你们', '未来可期', '永远的九年级'][i % 5],
  })),
  { id: 'teacher-1', name: '王建国', avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=teacher1', role: 'teacher', subject: '语文', classId: 'class-1', bio: '从教20年，用心浇灌每一朵花', quote: '教育是一棵树摇动另一棵树' },
  { id: 'teacher-2', name: '李秀兰', avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=teacher2', role: 'teacher', subject: '数学', classId: 'class-2', bio: '严谨治学，关爱学生', quote: '数学之美在于简洁' },
  { id: 'teacher-3', name: '张志强', avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=teacher3', role: 'teacher', subject: '英语', classId: 'class-3', bio: '寓教于乐，教学相长', quote: 'The world is your oyster' },
  { id: 'teacher-4', name: '赵丽华', avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=teacher4', role: 'teacher', subject: '物理', classId: 'class-4', bio: '用实验点亮好奇心', quote: '物理是理解世界的钥匙' },
  { id: 'teacher-5', name: '刘德明', avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=teacher5', role: 'teacher', subject: '化学', classId: 'class-5', bio: '在分子间寻找美', quote: '化学让不可能变为可能' },
  { id: 'teacher-6', name: '陈文静', avatar: 'https://api.dicebear.com/7.x/thumbs/svg?seed=teacher6', role: 'teacher', subject: '历史', classId: 'class-6', bio: '以史为鉴，面向未来', quote: '读史使人明智' },
]

export const messages: Message[] = Array.from({ length: 20 }, (_, i) => ({
  id: `msg-${i + 1}`,
  author: `${firstNames[i % 10]}${lastNames[i % 15]}`,
  avatar: `https://api.dicebear.com/7.x/thumbs/svg?seed=msg${i + 1}`,
  content: [
    '还记得我们一起在操场上奔跑的日子吗？那些笑声永远刻在我心里。',
    '感谢老师三年的教导，您辛苦了！',
    '毕业快乐！希望我们都能成为更好的自己。',
    '食堂的红烧肉是我最想念的味道',
    '教室后排的那张桌子，写满了我们的故事',
    '运动会那天的夕阳特别美',
    '永远记得数学课上偷偷传纸条的日子',
    '三年很短，回忆很长。珍惜每一次相遇。',
    '愿所有郑店中学2023级的同学前程似锦！',
    '感谢这段青春，让我遇见了最好的你们',
  ][i % 10],
  classId: `class-${(i % 6) + 1}`,
  likes: Math.floor(Math.random() * 80) + 5,
  approved: i < 15,
  featured: i < 3,
  createdAt: `2024-0${(i % 6) + 1}-${String((i % 28) + 1).padStart(2, '0')}`,
}))

export const stats: Stats = {
  totalPhotos: 2400,
  totalVideos: 86,
  totalStudents: 264,
  totalTeachers: 36,
  totalClasses: 6,
  totalMessages: 1520,
  totalLikes: 8960,
}
