// 标签云：按主题分组展示标签，字号反映关联文章数量
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "标签" };

// 标签主题分组（按标签关键词归类，未匹配的归入"其他主题"）
const groups = [
  { name: "网络与协议", icon: "🌐", color: "text-sky-600", match: ["互联网", "网络", "HTTP", "Web"] },
  { name: "前端技术", icon: "🎨", color: "text-emerald-600", match: ["HTML", "CSS", "JavaScript", "TypeScript", "前端框架", "Vue3", "React", "移动端", "WebView"] },
  { name: "工具与工程", icon: "🧰", color: "text-amber-600", match: ["Git", "AI", "Node.js", "架构", "文本处理", "Markdown"] },
  { name: "后端与全栈", icon: "⚙️", color: "text-rose-600", match: ["Next.js", "渲染策略", "Prisma", "数据库", "全栈", "Server Actions"] },
];

export default async function TagsPage() {
  const allTags = await prisma.tag.findMany({
    include: { _count: { select: { posts: true } } },
  });
  allTags.sort((a, b) => b._count.posts - a._count.posts);

  const max = Math.max(...allTags.map((t) => t._count.posts), 1);
  const assigned = new Set<string>();

  // 按分组归类，避免重复
  const grouped = groups.map((g) => {
    const tags = allTags.filter((t) => g.match.includes(t.name) && !assigned.has(t.name));
    tags.forEach((t) => assigned.add(t.name));
    return { ...g, tags };
  });
  const others = allTags.filter((t) => !assigned.has(t.name));

  const tagLink = (t: (typeof allTags)[number], compact = false) => {
    const scale = t._count.posts / max;
    const size = compact
      ? "text-sm"
      : scale > 0.6
        ? "text-xl"
        : scale > 0.3
          ? "text-base"
          : "text-sm";
    return (
      <Link
        key={t.id}
        href={`/tags/${encodeURIComponent(t.name)}`}
        className={`${size} px-3 py-1.5 border border-border rounded-full bg-white hover:border-primary hover:text-primary hover:shadow-sm transition-all inline-flex items-center gap-1.5`}
      >
        {t.name} <span className="text-xs text-slate-400">({t._count.posts})</span>
      </Link>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">标签云</h1>
        <p className="text-slate-600">
          共 {allTags.length} 个主题标签，按技术领域分组。字号越大，关联的文章越多。
        </p>
      </div>

      <div className="space-y-5">
        {grouped.map((g) => (
          <section key={g.name} className="border border-border rounded-2xl p-6 bg-white">
            <h2 className={`font-bold mb-4 flex items-center gap-2 ${g.color}`}>
              <span>{g.icon}</span>
              {g.name}
              <span className="text-xs font-normal text-slate-400">· {g.tags.length} 个标签</span>
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {g.tags.length > 0 ? g.tags.map((t) => tagLink(t)) : <span className="text-sm text-slate-400">暂无标签</span>}
            </div>
          </section>
        ))}

        {others.length > 0 && (
          <section className="border border-border rounded-2xl p-6 bg-white">
            <h2 className="font-bold mb-4 flex items-center gap-2 text-slate-600">
              <span>🏷️</span>其他主题
              <span className="text-xs font-normal text-slate-400">· {others.length} 个标签</span>
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {others.map((t) => tagLink(t))}
            </div>
          </section>
        )}
      </div>

      <div className="mt-8 text-center text-sm text-slate-500">
        <Link href="/" className="text-primary hover:underline">← 返回首页浏览全部文章</Link>
      </div>
    </div>
  );
}
