// 种子数据：按课程 14 讲生成示例笔记，开箱即可演示
// 参照 examples/fullstack-app/scripts/seed.mjs
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const lessons = [
  {
    title: "课程导言与互联网概述：Web 是如何运转的",
    slug: "intro-to-web",
    category: "课程笔记",
    tags: ["导言", "互联网"],
    excerpt: "从一次浏览器请求出发，认识客户端、服务器、DNS 与 URL 的关系，建立整门课程的知识地图。",
    content: `# 课程导言与互联网概述

## 一句话理解 Web
Web 是运行在互联网之上的信息系统：浏览器（客户端）通过 HTTP 协议向服务器请求资源，服务器返回 HTML、CSS、JavaScript 等内容，浏览器再渲染成页面。

## 关键角色
- **客户端**：发起请求、渲染页面、执行前端脚本。
- **服务器**：接收请求、处理业务逻辑、查询数据库、返回响应。
- **DNS**：把人类可读的域名解析为服务器 IP 地址。
- **URL**：定位网络资源的地址，包含协议、主机、路径与查询参数。

## 一次请求的过程
1. 用户在浏览器输入 URL，浏览器先查询 DNS 得到 IP。
2. 浏览器与服务器建立 TCP 连接（HTTPS 还会进行 TLS 握手）。
3. 浏览器发送 HTTP 请求报文。
4. 服务器处理请求并返回 HTTP 响应报文。
5. 浏览器解析 HTML、加载 CSS/JS，最终渲染页面。

> 这门课随后会沿着这条链路，逐层深入协议、页面、脚本、框架与全栈实战。`,
  },
  {
    title: "数据通信、网络协议与 Internet 基础",
    slug: "network-basics",
    category: "课程笔记",
    tags: ["网络", "HTTP"],
    excerpt: "理解分层模型、TCP/IP 协议族与常用网络命令，知道数据在网络中如何被封装与传输。",
    content: `# 数据通信与网络协议

## 分层模型的意义
网络协议采用分层设计，每一层只关心自己的职责，通过接口与上下层协作。经典 TCP/IP 模型分为四层：

| 层次 | 主要协议 | 作用 |
| --- | --- | --- |
| 应用层 | HTTP、DNS、FTP | 面向具体应用 |
| 传输层 | TCP、UDP | 端到端的可靠或快速传输 |
| 网络层 | IP、ICMP | 寻址与路由 |
| 链路层 | Ethernet、Wi-Fi | 相邻节点之间的帧传输 |

## TCP 与 UDP
- **TCP**：面向连接、可靠传输、有流量控制与拥塞控制，适合网页、文件传输。
- **UDP**：无连接、开销小、不保证送达，适合实时音视频、DNS 查询。

## 常用网络命令
\`ping\` 测试连通性，\`ipconfig\`/\`ifconfig\` 查看本地网络配置，\`traceroute\` 查看路由路径，\`curl\` 直接发起 HTTP 请求观察响应。

这些命令是排查网络问题的第一线工具。`,
  },
  {
    title: "Git 与 AI 编程助手：版本控制与协作",
    slug: "git-and-ai",
    category: "课程笔记",
    tags: ["Git", "AI"],
    excerpt: "掌握 Git 的工作区、暂存区与提交历史，理解 AI 编程助手的三端形态与声明规范。",
    content: `# Git 与 AI 编程助手

## Git 的三个区域
- **工作区**：你正在编辑的文件。
- **暂存区**：\`git add\` 后将改动放入，等待提交。
- **版本库**：\`git commit\` 将暂存区内容记录为一次不可变的提交。

常用命令：\`git status\` 看状态，\`git add\` 暂存，\`git commit -m "msg"\` 提交，\`git log --oneline\` 查看历史，\`git branch\` 与 \`git merge\` 管理分支。

## 好提交的习惯
每次提交只做一件事，提交信息说明「做了什么」与「为什么」。例如 \`feat: 添加文章搜索功能\`、\`fix: 修复评论时间显示\`。

## AI 编程助手
AI 工具分为 IDE 插件、CLI Agent、桌面版 Agent 三端形态。课程强调 **可用 AI、须声明、能解释** 三原则：使用 AI 辅助开发是允许的，但必须在 \`AI_USAGE.md\` 中如实说明使用方式，并且自己要能解释提交的代码。`,
  },
  {
    title: "WWW 架构与 HTTP：请求、响应与状态码",
    slug: "www-and-http",
    category: "课程笔记",
    tags: ["HTTP", "Web"],
    excerpt: "拆解 HTTP 报文结构、方法、状态码与 Cookie 机制，理解无状态协议如何支撑有状态的 Web 应用。",
    content: `# WWW 架构与 HTTP

## HTTP 报文
请求报文包含请求行（方法、路径、版本）、请求头与请求体；响应报文包含状态行（版本、状态码、原因短语）、响应头与响应体。

## 常见方法
GET 获取资源，POST 提交数据，PUT 更新资源，DELETE 删除资源，PATCH 部分更新。

## 状态码速记
- 2xx：成功（200 OK、201 Created）
- 3xx：重定向（301 永久、302 临时）
- 4xx：客户端错误（404 Not Found、400 Bad Request）
- 5xx：服务端错误（500 Internal Server Error）

## Cookie 与会话
HTTP 本身无状态。服务器通过 \`Set-Cookie\` 响应头向浏览器写入标识，浏览器后续请求自动携带 Cookie，从而维持登录等状态。HttpOnly Cookie 不能被 JavaScript 读取，可降低 XSS 风险。`,
  },
  {
    title: "HTML 与 CSS：结构、样式与盒模型",
    slug: "html-css",
    category: "课程笔记",
    tags: ["HTML", "CSS"],
    excerpt: "从语义化标签到盒模型与 Flex/Grid 布局，掌握构建页面结构与视觉呈现的基础。",
    content: `# HTML 与 CSS

## 语义化 HTML
使用 \`<header>\`、\`<nav>\`、\`<main>\`、\`<article>\`、\`<footer>\` 等语义标签，让页面结构清晰，有利于可访问性与 SEO。

## 盒模型
每个元素都是一个盒子，由内容（content）、内边距（padding）、边框（border）、外边距（margin）组成。\`box-sizing: border-box\` 让宽度包含 padding 与 border，布局计算更直观。

## 布局演进
- **普通流**：元素按文档顺序排列。
- **浮动**：早期用于图文环绕，副作用多。
- **Flexbox**：一维布局，适合导航栏、按钮组。
- **Grid**：二维布局，适合整体页面骨架与卡片网格。

## 响应式设计
通过媒体查询 \`@media\`、相对单位与弹性布局，让页面在手机、平板、桌面都有良好表现。`,
  },
  {
    title: "JavaScript 与 TypeScript：从脚本到类型安全",
    slug: "js-ts",
    category: "课程笔记",
    tags: ["JavaScript", "TypeScript"],
    excerpt: "梳理 JS 核心语法、异步机制，以及 TypeScript 如何用静态类型提升大型项目可维护性。",
    content: `# JavaScript 与 TypeScript

## JavaScript 核心
变量与作用域、函数与闭包、原型与类、数组与对象、事件循环是 JS 的五大基石。异步编程经历 callback → Promise → async/await 的演进。

\`\`\`js
async function loadPost(id) {
  const res = await fetch(\`/api/posts/\${id}\`);
  if (!res.ok) throw new Error("加载失败");
  return res.json();
}
\`\`\`

## 为什么需要 TypeScript
JavaScript 是动态类型语言，错误往往运行时才发现。TypeScript 增加静态类型，在编码阶段就能发现大部分错误：

\`\`\`ts
interface Post {
  id: number;
  title: string;
  published: boolean;
}
function printTitle(post: Post) {
  console.log(post.title);
}
\`\`\`

类型注解、接口、泛型与类型推断让 IDE 补全更准确，重构更安全。`,
  },
  {
    title: "文本处理与 Web 小结：正则、Markdown 与数据格式",
    slug: "text-processing",
    category: "课程笔记",
    tags: ["文本处理", "Markdown"],
    excerpt: "掌握正则表达式、Markdown 写作与 JSON 数据格式，为后续内容管理打下基础。",
    content: `# 文本处理与 Web 小结

## 正则表达式
正则用于描述字符串模式，常用于校验与提取。例如邮箱校验：

\`\`\`js
const re = /^[\\w.-]+@[\\w.-]+\\.\\w+$/;
re.test("student@example.com"); // true
\`\`\`

## Markdown
Markdown 是轻量级标记语言，用简洁语法表达标题、列表、代码块与链接。本博客的文章正文就使用 Markdown 编写，渲染时转换为 HTML。

## JSON
JSON 是 Web 前后端交换数据的事实标准，语法是 JS 对象字面量的子集，键名必须加双引号。

\`\`\`json
{ "title": "课程笔记", "lessons": 14 }
\`\`\`

这些文本工具贯穿整个 Web 开发流程，是内容处理的瑞士军刀。`,
  },
  {
    title: "架构演进与 Node.js 生态：从页面到服务",
    slug: "node-ecosystem",
    category: "课程笔记",
    tags: ["Node.js", "架构"],
    excerpt: "回顾 Web 架构从静态页面到前后端分离的演进，理解 Node.js 在服务端开发中的定位。",
    content: `# 架构演进与 Node.js 生态

## 架构演进路线
1. **静态页面**：服务器直接返回 HTML 文件。
2. **服务端渲染**：服务端拼装 HTML（JSP、PHP、ASP）。
3. **前后端分离**：前端 SPA + 后端 RESTful API，通过 JSON 交互。
4. **元框架回归**：Next.js、Nuxt 等框架融合服务端渲染与客户端交互，兼顾首屏性能与开发体验。

## Node.js 的特点
Node.js 基于 V8 引擎，采用事件驱动、非阻塞 I/O，适合高并发 I/O 密集型场景。npm 是全世界最大的包生态。

## 常用工具链
包管理（npm/pnpm）、构建工具（Vite/Turbopack）、代码规范（ESLint/Prettier）、类型检查（TypeScript）构成现代前端工程化的基础设施。`,
  },
  {
    title: "Vue 3：组合式 API 与响应式原理",
    slug: "vue3-basics",
    category: "课程笔记",
    tags: ["Vue3", "前端框架"],
    excerpt: "学习 Vue 3 的响应式系统、组合式 API 与组件通信，理解声明式 UI 的核心思想。",
    content: `# Vue 3 基础

## 响应式原理
Vue 3 使用 Proxy 对数据进行劫持，当数据变化时自动更新依赖它的视图。相比 Vue 2 的 \`Object.defineProperty\`，Proxy 能监听数组下标与新增属性。

## 组合式 API
\`\`\`vue
<script setup>
import { ref, computed } from "vue";
const count = ref(0);
const doubled = computed(() => count.value * 2);
</script>
<template>
  <button @click="count++">{{ count }} → {{ doubled }}</button>
</template>
\`\`\`

\`ref\` 定义响应式数据，\`computed\` 定义计算属性，\`watch\` 监听变化。组合式 API 让相关逻辑聚合在一起，便于复用与测试。

## 组件通信
父传子用 props，子传父用 emit，跨层级用 provide/inject 或状态管理库 Pinia。`,
  },
  {
    title: "React 与框架选型：组件、状态与 Hooks",
    slug: "react-basics",
    category: "课程笔记",
    tags: ["React", "前端框架"],
    excerpt: "理解 React 的组件化思想、JSX 语法与 Hooks，并学会在框架之间做理性选型。",
    content: `# React 与框架选型

## 组件与 JSX
React 把 UI 拆分为组件，组件是接收输入（props）并返回 UI 的函数。JSX 是 JavaScript 的语法扩展，允许在 JS 中书写类似 HTML 的结构。

## Hooks
\`\`\`jsx
import { useState, useEffect } from "react";
function Counter() {
  const [count, setCount] = useState(0);
  useEffect(() => { document.title = \`点击 \${count} 次\`; }, [count]);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
\`\`\`

\`useState\` 管理状态，\`useEffect\` 处理副作用，\`useMemo\`/\`useCallback\` 优化性能。

## 框架选型
- **Vue 3**：上手平缓、模板直观、中文生态好。
- **React**：生态庞大、灵活度高、函数式风格鲜明。
- **Svelte/Astro**：编译时优化，运行时开销小。

选型要结合团队熟悉度、项目规模与性能需求，而不是盲目追随流行。`,
  },
  {
    title: "元框架与渲染策略：SSR、SSG、ISR 与 CSR",
    slug: "meta-frameworks",
    category: "课程笔记",
    tags: ["Next.js", "渲染策略"],
    excerpt: "比较四种主流渲染策略的优劣，理解 Next.js App Router 中服务端组件与客户端组件的分工。",
    content: `# 元框架与渲染策略

## 四种渲染策略
| 策略 | 生成时机 | 优点 | 适用 |
| --- | --- | --- | --- |
| CSR 客户端渲染 | 浏览器运行时 | 交互灵活 | 后台系统 |
| SSG 静态生成 | 构建时 | 速度最快、利于 SEO | 文档、博客 |
| SSR 服务端渲染 | 每次请求 | 内容实时、利于 SEO | 新闻、电商 |
| ISR 增量静态再生成 | 构建后周期性更新 | 兼顾静态与新鲜 | 内容站 |

## Next.js App Router
App Router 默认使用 **服务端组件（RSC）**：组件在服务端执行，可以直接查询数据库，查询结果不会进入前端包。需要交互时用 \`"use client"\` 标记客户端组件边界。

## 数据写入：Server Actions
Server Actions 允许在表单中直接调用服务端函数，无需手写 API 路由。写操作后用 \`revalidatePath()\` 使缓存失效，页面重新渲染。

本项目正是这一范式的实践：服务端组件直读 Prisma，写操作经 Server Actions。`,
  },
  {
    title: "工具链、数据库与 Prisma：类型安全的数据访问",
    slug: "prisma-database",
    category: "课程笔记",
    tags: ["Prisma", "数据库"],
    excerpt: "掌握 Prisma 的 schema 建模、迁移与 CRUD API，理解 ORM 如何提升数据访问的效率与安全。",
    content: `# 工具链、数据库与 Prisma

## ORM 的价值
手写 SQL 容易拼接错误、类型混乱。ORM（对象关系映射）让开发者用对象方式操作数据库，Prisma 还能根据 schema 生成类型安全的客户端。

## Prisma 工作流
1. 在 \`schema.prisma\` 中定义数据源与模型。
2. \`npx prisma migrate dev --name init\` 生成迁移并建表。
3. \`npx prisma generate\` 生成类型化客户端。
4. 在代码中调用 \`prisma.post.findMany()\` 等方法。

## 关系建模
- 一对多：文章属于一个分类，分类下有多篇文章。
- 多对多：文章可以有多个标签，标签也可以属于多篇文章（Prisma 隐式关系表）。

## SQLite 的优势
SQLite 是嵌入式数据库，零配置、单文件存储，非常适合课程作业与本地开发演示。生产环境可平滑切换到 MySQL/PostgreSQL。`,
  },
  {
    title: "全栈实战与 Java 后端对照：完整闭环的构建",
    slug: "fullstack-practice",
    category: "作业展示",
    tags: ["全栈", "Server Actions"],
    excerpt: "以本课程展示站为例，走通从数据建模、服务端渲染到表单提交的完整全栈闭环。",
    content: `# 全栈实战：一个完整闭环

## 本站的实现路径
1. **建模**：用 Prisma 定义 User、Post、Category、Tag、Comment 五个模型。
2. **读**：首页服务端组件直接调用 \`prisma.post.findMany()\`，按条件筛选、分页。
3. **写**：后台表单通过 Server Actions 调用 \`prisma.post.create()\` 等方法，成功后 \`revalidatePath()\` 刷新。
4. **认证**：密码验证通过后写入 HttpOnly Cookie，后台页面在服务端校验会话。
5. **展示**：Tailwind CSS 完成响应式布局，react-markdown 渲染文章正文。

## 与 Java 后端对照
Java 生态常用 Spring Boot + MyBatis/JPA，通过 Controller 接收请求、Service 处理业务、Repository 访问数据库。Next.js 的全栈模式把 Controller 与部分 Service 收敛到 Server Actions，用 TypeScript 统一前后端类型。

两者本质相同：**接收输入 → 校验 → 持久化 → 返回视图**，只是工程组织方式不同。理解这一点，就能在不同技术栈之间迁移。`,
  },
  {
    title: "移动互联网与 WebView：H5 与原生桥接",
    slug: "webview-mobile",
    category: "项目记录",
    tags: ["WebView", "移动端"],
    excerpt: "了解 WebView 的工作原理、H5 与原生通信的桥接机制，以及跨端方案的基本思路。",
    content: `# 移动互联网与 WebView

## WebView 是什么
WebView 是原生应用中嵌入的浏览器内核组件，让 App 内可以直接展示网页。它兼有 Web 的灵活迭代与原生应用的分发能力。

## 桥接机制
H5 与原生通过 JS Bridge 通信：
- **JS 调原生**：通过约定好的全局对象或 URL Scheme 发送消息。
- **原生调 JS**：WebView 执行 \`evaluateJavascript\` 调用页面中的回调函数。

## 跨端方案
 uni-app、Taro、Flutter、React Native 等方案试图用一套代码覆盖多端。它们的取舍在于：复用程度越高，对原生能力的直接控制越弱。

## 实践要点
移动端页面要注意视口设置、触摸事件、图片尺寸与性能优化，避免桌面端思维直接搬移。`,
  },
];

async function main() {
  // 清空旧数据（按外键依赖顺序删除），保证可重复执行
  await prisma.comment.deleteMany();
  await prisma.post.deleteMany();
  await prisma.category.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.user.deleteMany();

  await prisma.user.create({ data: { username: "admin" } });

  // 分类
  const categoryNames = ["课程笔记", "作业展示", "项目记录"];
  const categories = {};
  for (const name of categoryNames) {
    categories[name] = await prisma.category.create({
      data: { name, slug: name === "课程笔记" ? "notes" : name === "作业展示" ? "assignments" : "projects" },
    });
  }

  // 所有标签去重
  const tagNames = [...new Set(lessons.flatMap((l) => l.tags))];
  const tags = {};
  for (const name of tagNames) {
    tags[name] = await prisma.tag.create({ data: { name } });
  }

  // 文章
  for (const [index, lesson] of lessons.entries()) {
    await prisma.post.create({
      data: {
        title: lesson.title,
        slug: lesson.slug,
        excerpt: lesson.excerpt,
        content: lesson.content,
        status: "published",
        views: 30 + ((index * 37) % 220),
        publishedAt: new Date(Date.UTC(2026, 10, 1 + index * 2, 8, 0, 0)),
        categoryId: categories[lesson.category].id,
        tags: { connect: lesson.tags.map((t) => ({ id: tags[t].id })) },
      },
    });
  }

  // 示例评论（直接显示）
  const posts = await prisma.post.findMany({ orderBy: { id: "asc" }, take: 3 });
  const sampleComments = [
    { postId: posts[0]?.id, author: "同学A", content: "写得很清楚，一次请求的过程终于理顺了！" },
    { postId: posts[1]?.id, author: "同学B", content: "TCP 和 UDP 的对比表格很实用，收藏了。" },
    { postId: posts[2]?.id, author: "同学C", content: "Git 三区域讲得很明白，提交历史纳入评分这点很关键。" },
  ].filter((c) => c.postId);
  for (const c of sampleComments) {
    await prisma.comment.create({ data: c });
  }

  console.log(`Seed 完成：${lessons.length} 篇文章、${categoryNames.length} 个分类、${tagNames.length} 个标签、${sampleComments.length} 条评论`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
