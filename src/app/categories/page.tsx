// 分类页：列出所有分类，含分类介绍、代表文章预览与数量统计
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "分类" };

// 分类的补充说明（按分类名匹配，未匹配则用默认文案）
const categoryInfo: Record<string, { desc: string; icon: string; color: string }> = {
  课程笔记: { desc: "对课堂知识的系统梳理，涵盖网络协议、前端基础、框架、数据库与渲染策略等核心主题。", icon: "📘", color: "from-indigo-500 to-blue-500" },
  作业展示: { desc: "课程作业的完整实现与复盘，展示从需求到落地的全栈开发闭环。", icon: "🛠️", color: "from-emerald-500 to-teal-500" },
  项目记录: { desc: "课堂之外的实践探索与技术延伸，记录跨端与移动端的学习心得。", icon: "🚀", color: "from-amber-500 to-orange-500" },
};

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    include: {
      _count: { select: { posts: true } },
      posts: {
        where: { status: "published" },
        orderBy: { publishedAt: "desc" },
        take: 3,
        select: { title: true, slug: true },
      },
    },
    orderBy: { id: "asc" },
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">文章分类</h1>
        <p className="text-slate-600">
          按内容类型浏览，共 {categories.length} 个分类、{categories.reduce((n, c) => n + c._count.posts, 0)} 篇文章。
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {categories.map((c) => {
          const info = categoryInfo[c.name] ?? { desc: "相关内容集合。", icon: "📁", color: "from-slate-500 to-slate-600" };
          return (
            <div key={c.id} className="border border-border rounded-2xl overflow-hidden bg-white hover:shadow-lg transition-shadow">
              <div className={`h-1.5 bg-gradient-to-r ${info.color}`} />
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{info.icon}</span>
                    <h2 className="text-xl font-bold">{c.name}</h2>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">
                    {c._count.posts} 篇
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-5 min-h-[42px]">{info.desc}</p>

                <div className="border-t border-border pt-4">
                  <div className="text-xs text-slate-400 mb-3">最近文章</div>
                  <ul className="space-y-2.5">
                    {c.posts.map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={`/posts/${p.slug}`}
                          className="text-sm text-slate-700 hover:text-primary transition-colors line-clamp-1 block"
                        >
                          · {p.title}
                        </Link>
                      </li>
                    ))}
                    {c.posts.length === 0 && <li className="text-sm text-slate-400">暂无文章</li>}
                  </ul>
                </div>

                <Link
                  href={`/categories/${c.slug}`}
                  className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary hover:gap-2 transition-all"
                >
                  查看该分类全部文章 →
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
