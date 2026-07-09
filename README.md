# 乐陵市郑店中学2023级毕业纪念馆

数字毕业纪念馆 · 珍藏青春记忆

## 技术栈

- **框架**: Next.js 16 + React 19 + TypeScript
- **样式**: Tailwind CSS 4
- **动画**: Framer Motion
- **组件**: Radix UI
- **图标**: Lucide React
- **字体**: Inter + Noto Sans SC

## 快速开始

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 生产构建
npm run build

# 启动生产服务
npm start
```

访问 http://localhost:3000

## 项目结构

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # 首页（欢迎页 + 主页）
│   ├── gallery/           # 相册页
│   ├── videos/            # 视频页
│   ├── classes/           # 班级页
│   ├── people/            # 人物页
│   ├── messages/          # 留言页
│   ├── upload/            # 上传页
│   ├── admin/             # 管理后台
│   └── api/               # API 路由
│       ├── stats/         # 统计数据
│       ├── messages/      # 留言管理
│       └── upload/        # 文件上传
├── components/
│   ├── ui/                # 通用 UI 组件
│   │   ├── AnimatedCounter.tsx
│   │   ├── ClassCard.tsx
│   │   ├── Lightbox.tsx
│   │   ├── MessageCard.tsx
│   │   ├── PersonCard.tsx
│   │   ├── PhotoCard.tsx
│   │   └── VideoCard.tsx
│   ├── layout/            # 布局组件
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── sections/          # 页面区块
│       ├── WelcomeScreen.tsx
│       ├── HomePage.tsx
│       └── StatsSection.tsx
├── data/
│   └── mock.ts            # 模拟数据
├── lib/
│   ├── utils.ts           # 工具函数
│   └── animations.ts      # 动画预设
└── types/
    └── index.ts           # TypeScript 类型定义
```

## 页面说明

| 页面 | 路径 | 功能 |
|------|------|------|
| 欢迎页 | / | 首次进入的仪式感动画 |
| 首页 | / (进入后) | Hero + 统计 + 照片 + 视频 + 班级 + 留言 |
| 相册 | /gallery | 瀑布流 + 灯箱 + 班级筛选 |
| 视频 | /videos | 视频卡片网格 |
| 班级 | /classes | 六个班级介绍 |
| 人物 | /people | 学生和老师卡片 + 搜索筛选 |
| 留言 | /messages | 留言列表 + 发表留言 |
| 上传 | /upload | 照片/视频拖拽上传 |
| 管理后台 | /admin | 仪表盘 + 内容审核 + 系统设置 |

## 管理后台

演示密码: `admin2023`

功能：
- 仪表盘（数据概览 + 最近活动）
- 照片管理
- 视频管理
- 留言审核
- 用户管理
- 系统设置

## 设计规范

- **主色**: #F59E0B（暖琥珀黄）
- **背景**: #FFFBF5（暖奶油色）
- **字体**: Inter + Noto Sans SC
- **设计参考**: Apple / Linear / Vercel
- **动画**: Framer Motion, cubic-bezier 缓动

## 部署

### Vercel（推荐）

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel
```

### Docker

```bash
docker build -t graduation-memorial .
docker run -p 3000:3000 graduation-memorial
```

## 后续扩展

- [ ] Supabase 数据库集成
- [ ] Cloudflare R2 存储
- [ ] 图片自动压缩 + WebP
- [ ] 视频 HLS 流媒体
- [ ] 实时通知
- [ ] SEO 优化
- [ ] PWA 支持

## 许可

© 2024 乐陵市郑店中学2023级
