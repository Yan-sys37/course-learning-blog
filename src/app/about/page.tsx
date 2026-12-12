// 关于页：站点介绍、课程大纲、技术架构、功能清单与开发历程
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "关于" };

// 课程 14 讲大纲（与种子数据一一对应）
const syllabus = [
  { no: "01", title: "课程导言与互联网概述", slug: "intro-to-web", stage: "基础" },
  { no: "02", title: "数据通信、网络协议与 Internet 基础", slug: "network-basics", stage: "基础" },
  { no: "03", title: "Git 与 AI 编程助手", slug: "git-and-ai", stage: "基础" },
  { no: "04", title: "WWW 架构与 HTTP", slug: "www-and-http", stage: "基础" },
  { no: "05", title: "HTML 与 CSS：结构、样式与盒模型", slug: "html-css", stage: "前端" },
  { no: "06", title: "JavaScript 与 TypeScript", slug: "js-ts", stage: "前端" },
  { no: "07", title: "文本处理与 Web 小结", slug: "text-processing", stage: "前端" },
  { no: "08", title: "架构演进与 Node.js 生态", slug: "node-ecosystem", stage: "架构" },
  { no: "09", title: "Vue 3：组合式 API 与响应式原理", slug: "vue3-basics", stage: "框架" },
  { no: "10", title: "React 与框架选型", slug: "react-basics", stage: "框架" },
  { no: "11", title: "元框架与渲染策略", slug: "meta-frameworks", stage: "框架" },
  { no: "12", title: "工具链、数据库与 Prisma", slug: "prisma-database", stage: "全栈" },
  { no: "13", title: "全栈实战与 Java 后端对照", slug: "fullstack-practice", stage: "全栈" },
  { no: "14", title: "移动互联网与 WebView", slug: "webview-mobile", stage: "移动" },
];

const features = [
  { icon: "🔍", title: "搜索与筛选", desc: "按关键词、分类多条件检索文章内容" },
  { icon: "📖", title: "Markdown 正文", desc: "支持代码高亮、表格与 GFM 扩展语法" },
  { icon: "💬", title: "访客评论", desc: "留言即时显示，支持留言表单校验" },
  { icon: "🔐", title: "后台认证", desc: "密码登录 + HttpOnly Cookie 会话" },
  { icon: "✍️", title: "内容管理", desc: "文章增删改查、草稿/发布切换与预览" },
  { icon: "📊", title: "数据仪表盘", desc: "文章、评论、分类与标签统计一览" },
];

const milestones = [
  { tag: "阶段一", title: "工程初始化", desc: "搭建 Next.js 骨架，配置 TypeScript、Tailwind 与 Git 仓库" },
  { tag: "阶段二", title: "数据建模", desc: "设计五张数据表与关系，生成迁移并填充 14 讲种子数据" },
  { tag: "阶段三", title: "前台实现", desc: "完成首页、详情、分类、标签、关于页与评论功能" },
  { tag: "阶段四", title: "后台管理", desc: "实现登录会话与文章、分类、标签、评论的完整 CRUD" },
  { tag: "阶段五", title: "文档与部署", desc: "编写 README 与 AI_USAGE，部署上线并同步 GitHub" },
];

export default async function AboutPage() {
  const [postCount, commentCount, categoryCount, tagCount, totalViews] = await Promise.all([
    prisma.post.count({ where: { status: "published" } }),
    prisma.comment.count(),
    prisma.category.count(),
    prisma.tag.count(),
    prisma.post.aggregate({ where: { status: "published" }, _sum: { views: true } }),
  ]);

  const stats = [
    { label: "篇文章", value: postCount },
    { label: "个分类", value: categoryCount },
    { label: "个标签", value: tagCount },
    { label: "条评论", value: commentCount },
    { label: "次阅读", value: totalViews._sum.views ?? 0 },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-3">关于本站</h1>
        <p className="text-slate-600 leading-relaxed max-w-3xl">
          这是一个 Web 全栈开发课程的学习展示站，用于沉淀课堂笔记、展示作业成果与记录项目实践。
          站点内容覆盖从互联网基础、HTTP 协议、HTML/CSS、JavaScript/TypeScript，到 Vue 3、React、
          元框架渲染策略、Prisma 数据库，再到全栈实战与移动 WebView 的完整课程脉络。
        </p>
      </div>

      {/* 数据统计 */}
      <section className="mb-10">
        <h2 className="text-xl font-bold mb-4">数据统计</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="border border-border rounded-xl p-4 text-center bg-white">
              <div className="text-2xl sm:text-3xl font-bold text-primary">{s.value}</div>
              <div className="text-xs text-slate-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 课程大纲 */}
      <section className="mb-10">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold">课程大纲</h2>
            <p className="text-sm text-slate-500 mt-1">14 讲内容，对应本站的全部学习笔记</p>
          </div>
          <Link href="/posts/intro-to-web" className="text-sm text-primary hover:underline">从第一讲开始 →</Link>
        </div>
        <div className="border border-border rounded-2xl overflow-hidden bg-white">
          <div className="grid grid-cols-[3rem_1fr_4rem] sm:grid-cols-[3.5rem_1fr_5rem] text-xs font-medium text-slate-500 bg-muted px-4 py-2 border-b border-border">
            <span>讲次</span><span>主题</span><span>阶段</span>
          </div>
          <div className="divide-y divide-border">
            {syllabus.map((row) => (
              <Link
                key={row.no}
                href={`/posts/${row.slug}`}
                className="grid grid-cols-[3rem_1fr_4rem] sm:grid-cols-[3.5rem_1fr_5rem] items-center px-4 py-3 hover:bg-slate-50 transition-colors text-sm"
              >
                <span className="text-slate-400 font-mono text-xs">{row.no}</span>
                <span className="text-slate-700 hover:text-primary transition-colors">{row.title}</span>
                <span className="text-xs text-slate-500">
                  <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600">{row.stage}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 技术实现 + 功能清单 */}
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <section>
          <h2 className="text-xl font-bold mb-4">技术实现</h2>
          <div className="border border-border rounded-2xl p-5 bg-white space-y-3">
            {[
              { k: "框架", v: "Next.js 16 App Router，服务端组件直读数据库" },
              { k: "数据层", v: "Prisma 6 + SQLite，类型安全的 ORM 访问" },
              { k: "写操作", v: "Server Actions，表单直调服务端函数并刷新缓存" },
              { k: "认证", v: "环境变量密码 + HMAC 签名的 HttpOnly Cookie" },
              { k: "样式", v: "Tailwind CSS 4 响应式布局" },
              { k: "Markdown", v: "react-markdown + remark-gfm 正文渲染" },
            ].map((item) => (
              <div key={item.k} className="flex gap-3 text-sm">
                <span className="font-semibold text-slate-900 w-20 flex-shrink-0">{item.k}</span>
                <span className="text-slate-600">{item.v}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">功能清单</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {features.map((f) => (
              <div key={f.title} className="border border-border rounded-xl p-4 bg-white">
                <div className="text-2xl mb-2">{f.icon}</div>
                <div className="font-semibold text-sm mb-1">{f.title}</div>
                <div className="text-xs text-slate-500 leading-relaxed">{f.desc}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 开发历程 */}
      <section className="mb-10">
        <h2 className="text-xl font-bold mb-4">开发历程</h2>
        <p className="text-sm text-slate-500 mb-5">本站按阶段提交，完整的提交历史保留在 GitHub 仓库中，可用 git log 查看。</p>
        <div className="space-y-3">
          {milestones.map((m, i) => (
            <div key={m.tag} className="flex gap-4 items-start border border-border rounded-xl p-4 bg-white">
              <div className="w-9 h-9 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                {i + 1}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-primary font-medium">{m.tag}</span>
                  <span className="font-semibold">{m.title}</span>
                </div>
                <p className="text-sm text-slate-600">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 作业说明 */}
      <section className="border border-indigo-200 bg-indigo-50/50 rounded-2xl p-6 mb-8">
        <h2 className="text-lg font-bold mb-2">课程作业说明</h2>
        <p className="text-sm text-slate-700 leading-relaxed">
          本站为课程作业 1 的提交成果，完整实现动态网站的内容管理闭环：访客可浏览、搜索、评论，
          博主可登录后管理文章、分类、标签与评论。所有内容均持久化于 SQLite 数据库。
          技术细节与运行方式见项目 README，AI 使用声明见 AI_USAGE.md。
        </p>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/" className="px-5 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">
          开始浏览文章
        </Link>
        <Link href="https://github.com/Yan-sys37/course-learning-blog" target="_blank" rel="noopener noreferrer" className="px-5 py-2 border border-border rounded-lg hover:border-primary transition-colors">
          查看源代码 →
        </Link>
      </div>
    </div>
  );
}
