// 文章详情：服务端组件，Markdown 正文 + 评论列表 + 留言表单
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { prisma } from "@/lib/prisma";
import { addComment } from "@/app/actions";
import CommentForm from "@/components/CommentForm";

function formatDate(d: Date) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(d);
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
  const [prev, next] = await Promise.all([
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
  ]);

  return (
    <article className="max-w-3xl mx-auto px-4 py-10">
      <Link href="/" className="text-sm text-slate-500 hover:text-primary mb-6 inline-block">
        ← 返回首页
      </Link>

      <header className="mb-8 pb-6 border-b border-border">
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
          {post.category && (
            <Link
              href={`/categories/${post.category.slug}`}
              className="px-2 py-0.5 bg-indigo-50 text-primary rounded-full hover:bg-indigo-100"
            >
              {post.category.name}
            </Link>
          )}
          <time dateTime={post.publishedAt?.toISOString()}>
            {post.publishedAt ? formatDate(post.publishedAt) : ""}
          </time>
          <span>· {post.views + 1} 次阅读</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold leading-tight">{post.title}</h1>
        <p className="mt-3 text-slate-600">{post.excerpt}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {post.tags.map((t) => (
            <Link
              key={t.id}
              href={`/tags/${encodeURIComponent(t.name)}`}
              className="text-sm text-slate-500 hover:text-primary"
            >
              #{t.name}
            </Link>
          ))}
        </div>
      </header>

      {/* Markdown 正文 */}
      <div className="markdown">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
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
          <CommentForm postId={post.id} slug={post.slug} action={addComment} />
        </div>
      </section>
    </article>
  );
}
