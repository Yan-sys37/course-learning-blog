// 首页：服务端组件直读数据库（参照 examples/fullstack-app/app/page.tsx）
// 展示数据概览、学习路径、分类导航与文章列表；支持关键词搜索、分类筛选与分页
import Link from "next/link";
import { prisma } from "@/lib/prisma";

const PAGE_SIZE = 6;

// 学习路径：把课程 14 讲按主题归为 6 个阶段，帮助学生建立知识地图
const roadmap = [
  { stage: "01", title: "网络基础", desc: "互联网概述 · TCP/IP · HTTP", color: "from-sky-500 to-blue-500" },
  { stage: "02", title: "页面构建", desc: "HTML 语义化 · CSS 盒模型与布局", color: "from-emerald-500 to-teal-500" },
  { stage: "03", title: "脚本语言", desc: "JavaScript 核心 · TypeScript 类型", color: "from-amber-500 to-orange-500" },
  { stage: "04", title: "前端框架", desc: "Vue 3 响应式 · React Hooks", color: "from-violet-500 to-purple-500" },
  { stage: "05", title: "全栈进阶", desc: "元框架渲染 · Prisma · Server Actions", color: "from-rose-500 to-pink-500" },
  { stage: "06", title: "移动与跨端", desc: "WebView · H5 与原生桥接", color: "from-indigo-500 to-blue-600" },
];

// 分类卡片配色与说明
const categoryMeta: Record<string, { desc: string; badge: string; color: string }> = {
  课程笔记: { desc: "课堂知识的梳理与总结，覆盖 14 讲核心内容", badge: "notes", color: "bg-indigo-50 text-indigo-600" },
  作业展示: { desc: "课程作业的完整实现与复盘记录", badge: "assignment", color: "bg-emerald-50 text-emerald-600" },
  项目记录: { desc: "实践项目的技术探索与经验沉淀", badge: "project", color: "bg-amber-50 text-amber-600" },
};

function formatDate(d: Date) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "UTC",
  }).format(d);
}

type SearchParams = Promise<{ q?: string; category?: string; page?: string }>;

export default async function HomePage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const category = params.category ?? "";
  const page = Math.max(1, Number(params.page) || 1);

  // 构造查询条件
  const where = {
    status: "published",
    ...(q
      ? {
          OR: [
            { title: { contains: q } },
            { excerpt: { contains: q } },
            { content: { contains: q } },
          ],
        }
      : {}),
    ...(category ? { category: { slug: category } } : {}),
  };

  const [posts, total, categories, tagCount, viewsAgg, latestPost] = await Promise.all([
    prisma.post.findMany({
      where,
      orderBy: { publishedAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      include: { category: true, tags: true, _count: { select: { comments: true } } },
    }),
    prisma.post.count({ where }),
    prisma.category.findMany({ include: { _count: { select: { posts: true } } } }),
    prisma.tag.count(),
    prisma.post.aggregate({ where: { status: "published" }, _sum: { views: true } }),
    prisma.post.findFirst({
      where: { status: "published" },
      orderBy: { publishedAt: "desc" },
      select: { title: true, slug: true, publishedAt: true },
    }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const totalPosts = categories.reduce((sum, c) => sum + c._count.posts, 0);
  const totalViews = viewsAgg._sum.views ?? 0;

  // 生成带查询参数的分页链接
  const pageHref = (p: number) => {
    const sp = new URLSearchParams();
    if (q) sp.set("q", q);
    if (category) sp.set("category", category);
    sp.set("page", String(p));
    return `/?${sp.toString()}`;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 text-white mb-10">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_80%_20%,#818cf8,transparent_50%)]" />
        <div className="relative px-6 sm:px-10 py-12 sm:py-14">
          <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-white/10 border border-white/20 mb-5">
            Web 全栈开发课程 · 作业 1
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            把每一堂课，沉淀成一篇笔记
          </h1>
          <p className="mt-4 text-slate-300 max-w-2xl leading-relaxed">
            这里记录了 Web 全栈开发课程的学习笔记、作业展示与项目实践。
            从互联网基础到全栈实战，一步步构建完整的知识体系。
          </p>

          {/* 数据概览 */}
          <div className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { label: "篇学习笔记", value: totalPosts },
              { label: "个内容分类", value: categories.length },
              { label: "个主题标签", value: tagCount },
              { label: "次累计阅读", value: totalViews },
            ].map((s) => (
              <div key={s.label} className="border border-white/15 rounded-xl px-4 py-3 bg-white/5">
                <div className="text-2xl sm:text-3xl font-bold text-white">{s.value}</div>
                <div className="text-xs text-slate-300 mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {latestPost && (
            <div className="mt-8 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-slate-400">最近更新</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs">NEW</span>
              <Link href={`/posts/${latestPost.slug}`} className="text-white hover:text-indigo-300 underline underline-offset-4 transition-colors">
                {latestPost.title}
              </Link>
              {latestPost.publishedAt && (
                <time className="text-slate-400 text-xs" dateTime={latestPost.publishedAt.toISOString()}>
                  · {formatDate(latestPost.publishedAt)}
                </time>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 学习路径 */}
      <section className="mb-10">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-xl font-bold">学习路径</h2>
            <p className="text-sm text-slate-500 mt-1">六个阶段，串起从网络基础到全栈实战的完整脉络</p>
          </div>
          <Link href="/about" className="text-sm text-primary hover:underline hidden sm:inline">
            查看课程大纲 →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {roadmap.map((step) => (
            <div key={step.stage} className="border border-border rounded-xl p-4 bg-white hover:shadow-md transition-shadow">
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${step.color} text-white text-xs font-bold flex items-center justify-center mb-3`}>
                {step.stage}
              </div>
              <div className="font-semibold text-sm mb-1">{step.title}</div>
              <div className="text-xs text-slate-500 leading-relaxed">{step.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 分类导航 */}
      <section className="mb-10">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-xl font-bold">按分类浏览</h2>
            <p className="text-sm text-slate-500 mt-1">三个板块，分别对应课堂笔记、作业与项目</p>
          </div>
          <Link href="/categories" className="text-sm text-primary hover:underline">
            全部分类 →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {categories.map((c) => {
            const meta = categoryMeta[c.name] ?? { desc: "相关内容集合", badge: "cat", color: "bg-slate-100 text-slate-600" };
            return (
              <Link
                key={c.id}
                href={`/categories/${c.slug}`}
                className="group border border-border rounded-xl p-5 hover:border-primary hover:shadow-md transition-all bg-white"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2.5 py-1 rounded-md text-xs font-medium ${meta.color}`}>
                    {c.name}
                  </span>
                  <span className="text-xs text-slate-400 group-hover:text-primary transition-colors">→</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-4 min-h-[40px]">{meta.desc}</p>
                <div className="text-xs text-slate-500">{c._count.posts} 篇文章</div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 搜索与筛选 */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">
            {q ? `搜索结果：${q}` : category ? `${categories.find(c => c.slug === category)?.name ?? "文章"} · 文章列表` : "全部文章"}
          </h2>
          <span className="text-sm text-slate-500">共 {total} 篇</span>
        </div>
        <form action="/" method="get" className="flex flex-wrap gap-2 mb-4">
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="搜索文章标题、摘要或正文…"
            className="flex-1 min-w-[220px] px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          {category && <input type="hidden" name="category" value={category} />}
          <button
            type="submit"
            className="px-5 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
          >
            搜索
          </button>
        </form>
        <div className="flex flex-wrap gap-2 text-sm">
          <Link
            href={q ? `/?q=${encodeURIComponent(q)}` : "/"}
            className={`px-3 py-1 rounded-full border transition-colors ${
              !category ? "bg-primary text-white border-primary" : "border-border text-slate-600 hover:border-primary"
            }`}
          >
            全部
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/?${new URLSearchParams({ ...(q ? { q } : {}), category: c.slug }).toString()}`}
              className={`px-3 py-1 rounded-full border transition-colors ${
                category === c.slug
                  ? "bg-primary text-white border-primary"
                  : "border-border text-slate-600 hover:border-primary"
              }`}
            >
              {c.name} ({c._count.posts})
            </Link>
          ))}
        </div>
      </section>

      {/* 文章列表 */}
      {posts.length === 0 ? (
        <div className="text-center py-20 text-slate-500 border border-dashed border-border rounded-xl">
          没有找到匹配的文章，换个关键词试试吧。
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {posts.map((post) => (
            <article
              key={post.id}
              className="border border-border rounded-xl p-5 hover:shadow-md hover:border-primary/40 transition-all bg-white"
            >
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                {post.category && (
                  <span className="px-2 py-0.5 bg-indigo-50 text-primary rounded-full">
                    {post.category.name}
                  </span>
                )}
                <time dateTime={post.publishedAt?.toISOString()}>
                  {post.publishedAt ? formatDate(post.publishedAt) : "未发布"}
                </time>
                <span>· {post.views} 次阅读</span>
              </div>
              <h2 className="text-lg font-bold mb-2 leading-snug">
                <Link href={`/posts/${post.slug}`} className="hover:text-primary transition-colors">
                  {post.title}
                </Link>
              </h2>
              <p className="text-sm text-slate-600 line-clamp-2 mb-4">{post.excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 3).map((t) => (
                    <Link
                      key={t.id}
                      href={`/tags/${encodeURIComponent(t.name)}`}
                      className="text-xs text-slate-500 hover:text-primary"
                    >
                      #{t.name}
                    </Link>
                  ))}
                </div>
                <Link
                  href={`/posts/${post.slug}#comments`}
                  className="text-xs text-slate-500 hover:text-primary"
                >
                  {post._count.comments} 条评论
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* 分页 */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-10">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={pageHref(p)}
              className={`w-9 h-9 flex items-center justify-center rounded-md text-sm ${
                p === page ? "bg-primary text-white" : "border border-border hover:border-primary"
              }`}
            >
              {p}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
