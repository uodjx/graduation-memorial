# 部署指南

## 方案一：Vercel（推荐）

### 优势
- 零配置部署
- 自动 HTTPS
- 全球 CDN
- 自动构建

### 步骤

1. 安装 Vercel CLI:
```bash
npm i -g vercel
```

2. 登录:
```bash
vercel login
```

3. 部署:
```bash
cd graduation-memorial
vercel
```

4. 生产部署:
```bash
vercel --prod
```

### 自定义域名

在 Vercel Dashboard → Settings → Domains 添加域名。

---

## 方案二：Cloudflare Pages

### 步骤

1. Fork 项目到 GitHub
2. 登录 Cloudflare Dashboard
3. Pages → Create a project → Connect to Git
4. 选择仓库
5. 构建设置:
   - Framework preset: Next.js
   - Build command: `npm run build`
   - Build output directory: `.next`
6. 部署

---

## 方案三：Docker

### Dockerfile

```dockerfile
FROM node:20-alpine AS base

FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
ENV PORT=3000
CMD ["node", "server.js"]
```

### 构建和运行

```bash
docker build -t graduation-memorial .
docker run -p 3000:3000 graduation-memorial
```

---

## 方案四：传统服务器

### PM2 部署

```bash
# 构建
npm run build

# 安装 PM2
npm i -g pm2

# 启动
pm2 start npm --name "graduation-memorial" -- start

# 保存 PM2 进程
pm2 save
pm2 startup
```

### Nginx 反向代理

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### HTTPS (Let's Encrypt)

```bash
certbot --nginx -d your-domain.com
```

---

## 环境变量

创建 `.env.local`:

```env
# 数据库（可选）
DATABASE_URL=

# 存储（可选）
R2_ENDPOINT=
R2_ACCESS_KEY=
R2_SECRET_KEY=
R2_BUCKET=

# 认证
ADMIN_PASSWORD=admin2023
```

---

## 部署后检查清单

- [ ] 首页正常加载
- [ ] 欢迎动画正常
- [ ] 相册页面照片显示
- [ ] 灯箱功能正常
- [ ] 视频页面正常
- [ ] 班级页面正常
- [ ] 人物搜索正常
- [ ] 留言功能正常
- [ ] 上传功能正常
- [ ] 管理后台登录正常
- [ ] 移动端适配正常
- [ ] HTTPS 正常
