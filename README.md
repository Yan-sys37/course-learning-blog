# 课程学习展示站（作业 1）

一个基于现代全栈技术栈开发的动态网站，用于沉淀 Web 全栈开发课程的学习笔记、作业展示与项目记录。内容全部存储于数据库，支持前台浏览、搜索、评论与后台内容管理。

技术栈：**Next.js 16（App Router）+ Prisma 6 + SQLite + Tailwind CSS 4**。

---

## 在线演示地址

无需本地配置，点开即可浏览（老师可直接访问）：

**<https://course-learning-blog.app.workbuddy.host/?sharecode=P4ZP6JLZ43>**

- 前台：文章列表、搜索、分类/标签、文章详情、评论均可用
- 后台：`/admin`，默认密码 `admin123`（在线环境已自动初始化种子数据）

> GitHub 仓库用于查看源代码与提交历史；动态网站需服务端运行环境，因此上方的在线地址用于直接预览网页效果。

---

## 一、需求分析

### 1.1 作业要求

使用现代全栈技术栈开发一个动态网站（建议 Next.js/Nuxt + Prisma + SQLite/MySQL）。本站选择 Next.js + Prisma + SQLite，围绕课程内容构建学习展示站，功能完整、可本地一键运行演示。

### 1.2 用户角色

| 角色 | 主要需求 |
| --- | --- |
| 访客（前台） | 浏览文章列表、搜索、按分类/标签筛选、阅读详情、发表评论 |
| 博主（后台） | 登录、查看统计、管理文章/分类/标签/评论 |

### 1.3 功能需求清单

**前台**

- 首页文章列表：分页展示、关键词搜索（标题/摘要/正文）、分类筛选
- 文章详情：Markdown 正文渲染、阅读量统计、上一篇/下一篇、评论列表与留言表单
- 分类页与分类文章列表
- 标签云与标签文章列表
- 关于页：站点介绍与数据统计

**后台**

- 密码登录（环境变量配置密码 + HttpOnly Cookie 会话）
- 仪表盘：文章数、草稿数、评论数、分类/标签数统计
- 文章管理：新建、编辑、删除、草稿/发布切换、Markdown 实时预览
- 分类管理、标签管理：新增与删除
- 评论管理：查看与删除

### 1.4 非功能需求

- 服务端渲染，查询逻辑不进入前端包
- 表单字段校验与错误提示
- 响应式布局，适配手机与桌面
- 依赖版本锁定，开箱可运行

---

## 二、方案设计

### 2.1 技术选型

| 层次 | 技术 | 选型理由 |
| --- | --- | --- |
| 框架 | Next.js 16 App Router | 元框架，融合服务端渲染与客户端交互，对应讲义 3.5/3.7 |
| 数据访问 | Prisma 6 | 类型安全 ORM，支持迁移与种子数据，对应讲义 3.6 |
| 数据库 | SQLite | 零配置、单文件，适合本地演示，对应讲义 3.6 |
| 样式 | Tailwind CSS 4 | 原子化 CSS，快速实现响应式布局 |
| Markdown | react-markdown + remark-gfm | 渲染文章正文，支持表格等 GFM 语法 |

本站参照课程示例 `examples/fullstack-app`（讲义 3.7 全栈实战骨架）的范式：服务端组件直读数据库，写操作经 Server Actions，无手写 API 路由。

### 2.2 系统架构

```
浏览器 ──► Next.js App Router
              │  服务端组件直读 Prisma（列表/详情/统计）
              │  Server Actions 处理表单（写库后 revalidatePath 刷新）
              ▼
           Prisma ORM ──► SQLite（dev.db）
```

### 2.3 数据模型（Prisma Schema）

| 模型 | 关键字段 | 关系 |
| --- | --- | --- |
| `User` | id, username | 博主账号 |
| `Post` | title, slug, excerpt, content, status, views, publishedAt | 多对一 Category，多对多 Tag，一对多 Comment |
| `Category` | name, slug | 一对多 Post |
| `Tag` | name | 多对多 Post |
| `Comment` | author, content, createdAt | 多对一 Post |

模型覆盖一对多与多对多两种典型关系；`status` 字段区分草稿与发布；`slug` 唯一用于详情页路由。

### 2.4 关键实现说明

- **服务端组件直查数据库**：首页 `src/app/page.tsx` 直接 `await prisma.post.findMany()`，数据查询不进前端包。
- **Server Actions 写操作**：`src/app/actions.ts`（前台评论）与 `src/app/admin/actions.ts`（后台 CRUD）均以 `"use server"` 标记，表单直接调用服务端函数，写库后 `revalidatePath()` 刷新缓存。
- **认证**：登录时比对环境变量密码，通过后写入 HMAC 签名的 HttpOnly Cookie；后台布局统一校验会话。
- **分页与筛选**：通过 URL 查询参数（`q`/`category`/`page`）驱动服务端查询状态，链接可分享、可刷新。

### 2.5 目录结构

```
src/
├── app/
│   ├── page.tsx                  # 首页
│   ├── posts/[slug]/page.tsx     # 文章详情
│   ├── categories/               # 分类页与分类详情
│   ├── tags/                     # 标签云与标签详情
│   ├── about/page.tsx            # 关于页
│   ├── actions.ts                # 前台 Server Actions
│   └── admin/
│       ├── login/page.tsx        # 登录页
│       ├── (dashboard)/          # 后台布局 + 各管理页
│       └── actions.ts            # 后台 Server Actions
├── components/                   # CommentForm、PostEditor
└── lib/
    ├── prisma.ts                 # Prisma 客户端单例
    └── auth.ts                   # 会话工具
prisma/
├── schema.prisma                 # 数据模型
├── migrations/                   # 迁移文件
scripts/
└── seed.mjs                      # 种子数据（14 讲课程内容）
```

---

## 三、运行说明

### 3.1 环境要求

- Node.js 22+（本项目使用 v22.23.4）
- npm 10+

### 3.2 本地启动

```bash
# 1. 安装依赖
npm install

# 2. 配置环境变量（仓库已提供 .env.example）
cp .env.example .env
# 如需修改后台密码，编辑 .env 中的 ADMIN_PASSWORD

# 3. 建表（SQLite 零配置）
npx prisma migrate dev --name init

# 4. 预置种子数据（14 篇课程笔记 / 3 个分类 / 26 个标签 / 3 条评论）
npm run db:seed

# 5. 启动开发服务器
npm run dev
```

浏览器打开 <http://localhost:3000> 访问前台，<http://localhost:3000/admin> 进入后台（默认密码 `admin123`）。

### 3.3 常用命令

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 生产构建 |
| `npm start` | 运行生产构建 |
| `npm run db:migrate` | 执行数据库迁移 |
| `npm run db:seed` | 重新填充种子数据（会清空现有数据） |
| `npm run db:reset` | 重置数据库（迁移 + 种子） |

### 3.4 关于依赖包与数据库文件

- `node_modules/`、`prisma/*.db` 等大文件/生成文件已加入 `.gitignore`，不纳入提交。
- 提交物包含完整的 git 提交历史，各功能按阶段提交，可用 `git log --oneline` 查看开发过程。

---

## 四、AI 使用说明

本项目使用 AI 编程助手辅助开发，已在 `AI_USAGE.md` 中按课程模板如实声明使用范围、方式与人工审查情况。所有提交的代码均经过本人阅读与验证，本地构建通过。
