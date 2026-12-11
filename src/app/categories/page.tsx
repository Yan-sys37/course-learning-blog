// 分类页：列出所有分类及文章数量
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "分类" };

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { posts: true } } },
    orderBy: { id: "asc" },
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2">文章分类</h1>
      <p className="text-slate-600 mb-8">按内容类型浏览课程笔记与作业成果。</p>
      <div className="grid gap-4 sm:grid-cols-3">
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`/categories/${c.slug}`}
            className="border border-border rounded-xl p-6 hover:border-primary hover:shadow-md transition-all bg-white"
          >
            <div className="text-xl font-bold text-primary mb-2">{c.name}</div>
            <div className="text-sm text-slate-500">{c._count.posts} 篇文章 →</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
