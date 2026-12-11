// 分类详情：某分类下的文章列表
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const category = await prisma.category.findUnique({ where: { slug } });
  return { title: category ? `${category.name} - 分类` : "分类" };
}

export default async function CategoryPostsPage({ params }: { params: Params }) {
  const { slug } = await params;
  const category = await prisma.category.findUnique({ where: { slug } });
  if (!category) notFound();

  const posts = await prisma.post.findMany({
    where: { status: "published", categoryId: category.id },
    orderBy: { publishedAt: "desc" },
    include: { tags: true },
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link href="/categories" className="text-sm text-slate-500 hover:text-primary mb-4 inline-block">
        ← 所有分类
      </Link>
      <h1 className="text-3xl font-bold mb-2">{category.name}</h1>
      <p className="text-slate-600 mb-8">共 {posts.length} 篇文章</p>
      <div className="space-y-4">
        {posts.map((post) => (
          <article key={post.id} className="border border-border rounded-xl p-5 hover:border-primary transition-colors bg-white">
            <h2 className="text-lg font-bold mb-2">
              <Link href={`/posts/${post.slug}`} className="hover:text-primary">{post.title}</Link>
            </h2>
            <p className="text-sm text-slate-600 mb-3">{post.excerpt}</p>
            <div className="flex flex-wrap gap-2 text-xs text-slate-500">
              {post.tags.map((t) => <span key={t.id}>#{t.name}</span>)}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
