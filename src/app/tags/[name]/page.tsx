// 标签详情：某标签下的文章列表
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

type Params = Promise<{ name: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { name } = await params;
  return { title: `#${decodeURIComponent(name)} - 标签` };
}

export default async function TagPostsPage({ params }: { params: Params }) {
  const { name } = await params;
  const tagName = decodeURIComponent(name);
  const tag = await prisma.tag.findUnique({ where: { name: tagName }, include: { posts: true } });
  if (!tag) notFound();

  const posts = await prisma.post.findMany({
    where: { status: "published", tags: { some: { id: tag.id } } },
    orderBy: { publishedAt: "desc" },
    include: { category: true },
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link href="/tags" className="text-sm text-slate-500 hover:text-primary mb-4 inline-block">
        ← 所有标签
      </Link>
      <h1 className="text-3xl font-bold mb-2">#{tagName}</h1>
      <p className="text-slate-600 mb-8">共 {posts.length} 篇文章</p>
      <div className="space-y-4">
        {posts.map((post) => (
          <article key={post.id} className="border border-border rounded-xl p-5 hover:border-primary transition-colors bg-white">
            <div className="text-xs text-primary mb-2">{post.category?.name}</div>
            <h2 className="text-lg font-bold mb-2">
              <Link href={`/posts/${post.slug}`} className="hover:text-primary">{post.title}</Link>
            </h2>
            <p className="text-sm text-slate-600">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
