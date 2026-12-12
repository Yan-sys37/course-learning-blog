// 文章详情：服务端组件，Markdown 正文 + 导读 + 相关信息 + 相关推荐 + 评论
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ReactNode } from "react";
import { prisma } from "@/lib/prisma";
import { addComment } from "@/app/actions";

function formatDate(d: Date) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(d);
}

// 从 Markdown 正文提取二级标题，用于生成导读
function extractHeadings(content: string): string[] {
  const matches = content.match(/^##\s+(.+)$/gm) ?? [];
  return matches.map((line) => line.replace(/^##\s+/, "").trim());
}

// 估算字数与阅读时长（按中文 400 字/分钟）
function readingStats(content: string) {
  const plain = content
    .replace(/```[\s\S]*?```/g, "") // 去代码块
    .replace(/[#*`>|\-\[\]()]/g, "") // 去 Markdown 符号
    .replace(/\s/g, "");
  const words = plain.length;
  return { words, minutes: Math.max(1, Math.ceil(words / 400)) };
}

// 从 ReactMarkdown 的 children 中提取纯文本，用于匹配标题锚点
function nodeText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join("");
  return "";
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const post = await prisma.post.findUnique({ where: { slug }, select: { title: true, excerpt: true } });
  return {
    title: post?.title ?? "文章未找到",
    description: post?.excerpt,
  };
}

export default async function PostPage({ params }: { params: Params }) {
  const { slug } = await params;

  const post = await prisma.post.findUnique({
    where: { slug },
    include: {
      category: true,
      tags: true,
      comments: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!post || post.status !== "published" || !post.publishedAt) notFound();

  // 阅读量 +1（写入后不 revalidate，避免每次浏览都触发页面重算）
  await prisma.post.update({ where: { id: post.id }, data: { views: { increment: 1 } } });

  // 上一篇 / 下一篇：按发布时间取相邻文章
  const [prev, next, related] = await Promise.all([
    prisma.post.findFirst({
      where: { status: "published", publishedAt: { lt: post.publishedAt } },
      orderBy: { publishedAt: "desc" },
      select: { slug: true, title: true },
    }),
    prisma.post.findFirst({
      where: { status: "published", publishedAt: { gt: post.publishedAt } },
      orderBy: { publishedAt: "asc" },
      select: { slug: true, title: true },
    }),
    // 相关推荐：同标签或同分类的文章，排除自己
    prisma.post.findMany({
      where: {
        status: "published",
        id: { not: post.id },
        OR: [
          { tags: { some: { id: { in: post.tags.map((t) => t.id) } } } },
          { categoryId: post.categoryId },
        ],
      },
      orderBy: { views: "desc" },
      take: 3,
      select: { slug: true, title: true, excerpt: true },
    }),
  ]);

  const headings = extractHeadings(post.content);
  const headingIds = new Map(headings.map((h, i) => [h, `heading-${i}`]));
  const stats = readingStats(post.content);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="lg:flex lg:gap-10">
        {/* 主体 */}
        <article className="flex-1 min-w-0">
          <Link href="/" className="text-sm text-slate-500 hover:text-primary mb-6 inline-block">
            ← 返回首页
          </Link>

          <header className="mb-8 pb-6 border-b border-border">
            <div className="flex items-center gap-2 text-sm text-slate-500 mb-3 flex-wrap">
              {post.category && (
                <Link
                  href={`/categories/${post.category.slug}`}
                  className="px-2 py-0.5 bg-indigo-50 text-primary rounded-full hover:bg-indigo-100"
                >
                  {post.category.name}
                </Link>
              )}
              <time dateTime={post.publishedAt?.toISOString()}>
                {formatDate(post.publishedAt)}
              </time>
              <span>· {post.views + 1} 次阅读</span>
              <span>· 约 {stats.words} 字</span>
              <span>· 阅读约 {stats.minutes} 分钟</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight">{post.title}</h1>
            <p className="mt-3 text-slate-600">{post.excerpt}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {post.tags.map((t) => (
                <Link
                  key={t.id}
                  href={`/tags/${encodeURIComponent(t.name)}`}
                  className="text-sm px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 hover:text-primary hover:bg-indigo-50 transition-colors"
                >
                  #{t.name}
                </Link>
              ))}
            </div>
          </header>

          {/* Markdown 正文：为二级标题注入锚点 id，供导读跳转 */}
          <div className="markdown">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h2: ({ children, ...props }) => {
                  const text = nodeText(children);
                  const id = headingIds.get(text);
                  return <h2 id={id} {...props}>{children}</h2>;
                },
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>

          {/* 上一篇 / 下一篇 */}
          <nav className="grid sm:grid-cols-2 gap-4 my-12 pt-6 border-t border-border">
            {prev ? (
              <Link href={`/posts/${prev.slug}`} className="p-4 border border-border rounded-lg hover:border-primary">
                <div className="text-xs text-slate-500 mb-1">← 上一篇</div>
                <div className="text-sm font-medium line-clamp-1">{prev.title}</div>
              </Link>
            ) : (
              <div />
            )}
            {next && (
              <Link
                href={`/posts/${next.slug}`}
                className="p-4 border border-border rounded-lg hover:border-primary text-right"
              >
                <div className="text-xs text-slate-500 mb-1">下一篇 →</div>
                <div className="text-sm font-medium line-clamp-1">{next.title}</div>
              </Link>
            )}
          </nav>

          {/* 相关推荐 */}
          {related.length > 0 && (
            <section className="mb-12">
              <h2 className="text-xl font-bold mb-4">相关推荐</h2>
              <div className="grid sm:grid-cols-3 gap-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/posts/${r.slug}`}
                    className="border border-border rounded-xl p-4 hover:border-primary hover:shadow-md transition-all bg-white"
                  >
                    <div className="text-sm font-semibold mb-2 line-clamp-2 leading-snug">{r.title}</div>
                    <div className="text-xs text-slate-500 line-clamp-2">{r.excerpt}</div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* 评论区 */}
          <section id="comments" className="scroll-mt-20">
            <h2 className="text-xl font-bold mb-1">评论（{post.comments.length}）</h2>
            <p className="text-sm text-slate-500 mb-5">欢迎交流，留言将直接显示。</p>

            <div className="space-y-4 mb-8">
              {post.comments.length === 0 ? (
                <p className="text-slate-500 text-sm py-4">还没有评论，来抢个沙发吧。</p>
              ) : (
                post.comments.map((c) => (
                  <div key={c.id} className="border border-border rounded-lg p-4 bg-muted/40">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm">{c.author}</span>
                      <time className="text-xs text-slate-500" dateTime={c.createdAt.toISOString()}>
                        {formatDate(c.createdAt)}
                      </time>
                    </div>
                    <p className="text-sm text-slate-700 whitespace-pre-wrap">{c.content}</p>
                  </div>
                ))
              )}
            </div>

            <div className="border border-border rounded-xl p-5">
              <h3 className="font-medium mb-4">发表评论</h3>
              {/* 直接把 Server Action 绑定到 form：Next.js 会渲染带隐藏 $ACTION_ID 字段的原生表单，
                  即使客户端 JS 未加载也能提交（渐进增强），比纯客户端包装更稳健。 */}
              <form action={addComment} className="space-y-3">
                <input type="hidden" name="postId" value={post.id} />
                <input type="hidden" name="slug" value={post.slug} />
                <input
                  name="author"
                  required
                  maxLength={40}
                  placeholder="你的昵称"
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
                <textarea
                  name="content"
                  required
                  maxLength={500}
                  rows={4}
                  placeholder="写下你的想法…（最多 500 字）"
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40 resize-y"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
                  >
                    发表评论
                  </button>
                </div>
              </form>
            </div>
          </section>
        </article>

        {/* 侧栏导读 */}
        {headings.length > 0 && (
          <aside className="hidden lg:block w-60 flex-shrink-0">
            <div className="sticky top-24">
              <div className="border border-border rounded-xl p-5 bg-white">
                <h2 className="text-sm font-bold mb-3 flex items-center gap-2">
                  <span className="text-primary">📑</span> 本文导读
                </h2>
                <nav className="space-y-2">
                  {headings.map((h, i) => (
                    <a
                      key={h}
                      href={`#heading-${i}`}
                      className="block text-sm text-slate-600 hover:text-primary transition-colors line-clamp-2"
                      title={h}
                    >
                      {i + 1}. {h}
                    </a>
                  ))}
                </nav>
              </div>
              <div className="mt-4 border border-border rounded-xl p-5 bg-white text-sm">
                <div className="font-bold mb-3">文章信息</div>
                <div className="space-y-2 text-slate-600">
                  <div className="flex justify-between"><span>字数</span><span>{stats.words}</span></div>
                  <div className="flex justify-between"><span>阅读时长</span><span>约 {stats.minutes} 分钟</span></div>
                  <div className="flex justify-between"><span>阅读量</span><span>{post.views + 1}</span></div>
                  <div className="flex justify-between"><span>评论</span><span>{post.comments.length}</span></div>
                </div>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
