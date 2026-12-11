// 首页：服务端组件直读数据库（参照 examples/fullstack-app/app/page.tsx）
// 支持关键词搜索、分类筛选与分页，全部在服务端完成
import Link from "next/link";
import { prisma } from "@/lib/prisma";

const PAGE_SIZE = 6;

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

  const [posts, total, categories] = await Promise.all([
    prisma.post.findMany({
      where,
      orderBy: { publishedAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      include: { category: true, tags: true, _count: { select: { comments: true } } },
    }),
    prisma.post.count({ where }),
    prisma.category.findMany({ include: { _count: { select: { posts: true } } } }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  // 生成带查询参数的分页链接
  const pageHref = (p: number) => {
    const sp = new URLSearchParams();
    if (q) sp.set("q", q);
    if (category) sp.set("category", category);
    sp.set("page", String(p));
    return `/?${sp.toString()}`;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Hero */}
      <section className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          把每一堂课，沉淀成一篇笔记
        </h1>
        <p className="mt-3 text-slate-600 max-w-2xl">
          这里记录了 Web 全栈开发课程的学习笔记、作业展示与项目实践。
          共收录 {total} 篇内容，从互联网基础到全栈实战，一步步构建完整的知识体系。
        </p>
      </section>

      {/* 搜索与筛选 */}
      <section className="mb-8 space-y-4">
        <form action="/" method="get" className="flex flex-wrap gap-2">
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
