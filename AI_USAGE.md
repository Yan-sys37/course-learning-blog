# AI 使用声明（AI_USAGE.md）

> 课程作业 1 · 课程学习展示站
> 依据课程「AI 使用三原则：可用 AI、须声明、能解释」如实填写。

## 一、使用的 AI 工具

| 项目 | 说明 |
| --- | --- |
| 工具名称 | WorkBuddy（腾讯，桌面版 Agent / CLI 形态） |
| 使用形态 | 桌面 Agent，具备文件读写、终端执行能力 |
| 使用时间 | 2026 年 12 月 11 日 |
| 模型 | 由工具自动调度（未在作业中指定具体模型） |

## 二、使用方式与范围

AI 工具参与了本项目的分析与代码生成，具体环节如下：

| 环节 | AI 参与方式 | 人工参与方式 |
| --- | --- | --- |
| 需求分析与选题 | 根据作业要求，辅助讨论网站定位、功能清单与技术选型 | 本人确认选题为「课程学习展示站」，敲定技术栈为 Next.js + Prisma + SQLite |
| 项目初始化 | 生成 `create-next-app` 初始化命令与依赖安装命令 | 本人检查生成结果、确认依赖版本 |
| 数据建模 | 依据课程示例 `examples/fullstack-app` 的 Prisma 范式，生成 5 个模型与关系 | 本人核对字段、关系与索引设计 |
| 种子数据 | 根据课程 14 讲目录，生成示例文章与评论内容 | 本人确认内容贴合课程主题 |
| 前台页面 | 生成首页、详情、分类、标签、关于页的服务端组件代码 | 本人审查查询逻辑、路由参数与样式 |
| 后台管理 | 生成登录会话、Server Actions CRUD 与管理页面 | 本人确认认证方式、字段校验与刷新逻辑 |
| 样式与文档 | 生成 Tailwind 样式、README 与本文档 | 本人审阅并按作业规范调整 |

## 三、人工审查与验证

- 所有 AI 生成的代码均已由本人逐文件阅读，确认逻辑与课程讲义概念对应。
- 本地执行 `npx prisma migrate dev`、`npm run db:seed`、`npm run build` 均通过，构建无类型错误。
- 修复过的问题（均由本人核对后采纳 AI 的修改建议）：
  1. Next.js 16 默认开启 Cache Components 导致动态页面预渲染报错 → 在 `next.config.ts` 中关闭该选项，回归课程讲义 3.7 的传统服务端渲染 + `revalidatePath` 范式。
  2. 文章详情页 `publishedAt` 可为空引发 TypeScript 类型错误 → 增加空值守卫收窄类型。
  3. 标签云按关联数量排序在部分 Prisma 版本存在兼容问题 → 改为在 JS 层排序。
- 提交历史按功能阶段拆分（初始化 → 数据模型 → 前台 → 后台 → 文档），本人理解每次提交的内容。

## 四、能解释性说明

本人能够解释所提交代码的关键实现，主要落点如下，便于抽查答辩时定位：

| 概念 | 代码位置 | 解释要点 |
| --- | --- | --- |
| 服务端组件直读数据库 | `src/app/page.tsx` | 页面为 async 组件，直接 `await prisma.post.findMany()`，查询在服务端执行，不进入前端包 |
| Server Actions | `src/app/actions.ts`、`src/app/admin/actions.ts` | `"use server"` 标记的服务端函数，表单直接调用，写库后 `revalidatePath()` 刷新缓存；对应讲义 3.7 |
| Prisma 建模 | `prisma/schema.prisma` | 一对多（Post-Category）、多对多（Post-Tag）、一对多（Post-Comment）关系建模；对应讲义 3.6 |
| 会话认证 | `src/lib/auth.ts` | 环境变量密码比对 + HMAC 令牌写入 HttpOnly Cookie；后台布局统一校验；对应讲义 2.2.8 |
| 分页与筛选 | `src/app/page.tsx` | URL 查询参数驱动服务端查询，构造 `where` 条件与 `skip/take` 分页 |
| Markdown 渲染 | `src/app/posts/[slug]/page.tsx` | react-markdown + remark-gfm 渲染正文 |

## 五、声明确认

本人确认：上述 AI 使用情况如实填写，未隐瞒 AI 参与环节；提交的代码均由本人阅读、验证并能够解释；理解「未声明或声明不实，一经查实按学术不端处理」的规定。
