// 标签云：按标签关联文章数量排序显示
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "标签" };

export default async function TagsPage() {
  const tags = await prisma.tag.findMany({
    include: { _count: { select: { posts: true } } },
  });
  tags.sort((a, b) => b._count.posts - a._count.posts);

  // 按计数分档，给不同字号（标签云效果）
  const max = Math.max(...tags.map((t) => t._count.posts), 1);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2">标签云</h1>
      <p className="text-slate-600 mb-8">通过主题标签快速定位相关内容。</p>
      <div className="flex flex-wrap gap-3">
        {tags.map((t) => {
          const scale = t._count.posts / max;
          const size = scale > 0.6 ? "text-xl" : scale > 0.3 ? "text-base" : "text-sm";
          return (
            <Link
              key={t.id}
              href={`/tags/${encodeURIComponent(t.name)}`}
              className={`${size} px-4 py-2 border border-border rounded-full bg-white hover:border-primary hover:text-primary transition-all`}
            >
              {t.name} <span className="text-xs text-slate-400">({t._count.posts})</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
