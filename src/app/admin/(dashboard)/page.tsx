// 后台仪表盘：统计文章、评论、分类、标签数量
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "仪表盘" };

export default async function AdminHome() {
  const [published, drafts, comments, categories, tags, recentPosts] = await Promise.all([
    prisma.post.count({ where: { status: "published" } }),
    prisma.post.count({ where: { status: "draft" } }),
    prisma.comment.count(),
    prisma.category.count(),
    prisma.tag.count(),
    prisma.post.findMany({
      orderBy: { updatedAt: "desc" },
      take: 5,
      include: { category: true },
    }),
  ]);

  const stats = [
    { label: "已发布文章", value: published, href: "/admin/posts" },
    { label: "草稿", value: drafts, href: "/admin/posts" },
    { label: "评论", value: comments, href: "/admin/comments" },
    { label: "分类 / 标签", value: `${categories} / ${tags}`, href: "/admin/categories" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">仪表盘</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="border border-border rounded-xl p-5 bg-white hover:border-primary transition-colors"
          >
            <div className="text-3xl font-bold text-primary">{s.value}</div>
            <div className="text-sm text-slate-500 mt-1">{s.label}</div>
          </Link>
        ))}
      </div>

      <div className="border border-border rounded-xl bg-white">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <h2 className="font-bold">最近更新的文章</h2>
          <Link href="/admin/posts" className="text-sm text-primary hover:underline">
            查看全部 →
          </Link>
        </div>
        <div className="divide-y divide-border">
          {recentPosts.map((p) => (
            <div key={p.id} className="px-5 py-3 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="font-medium truncate">{p.title}</div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {p.category?.name ?? "未分类"} · 更新于 {p.updatedAt.toISOString().slice(0, 10)}
                </div>
              </div>
              <span
                className={`shrink-0 px-2 py-0.5 rounded-full text-xs ${
                  p.status === "published"
                    ? "bg-green-50 text-green-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {p.status === "published" ? "已发布" : "草稿"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
