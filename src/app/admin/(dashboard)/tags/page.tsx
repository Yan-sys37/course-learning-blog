// 标签管理
import { prisma } from "@/lib/prisma";
import { createTag, deleteTag } from "../../actions";

export const metadata = { title: "标签管理" };

export default async function AdminTagsPage() {
  const tags = await prisma.tag.findMany({
    include: { _count: { select: { posts: true } } },
    orderBy: { id: "asc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">标签管理</h1>

      <div className="border border-border rounded-xl p-5 bg-white mb-6">
        <h2 className="font-medium mb-3">新增标签</h2>
        <form action={createTag} className="flex gap-2">
          <input
            name="name"
            required
            placeholder="标签名称"
            className="flex-1 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          <button type="submit" className="px-5 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark">
            添加
          </button>
        </form>
      </div>

      <div className="border border-border rounded-xl p-5 bg-white">
        <div className="flex flex-wrap gap-3">
          {tags.map((t) => (
            <div key={t.id} className="flex items-center gap-2 px-3 py-1.5 border border-border rounded-full text-sm">
              <span>#{t.name}</span>
              <span className="text-xs text-slate-400">({t._count.posts})</span>
              <form action={deleteTag}>
                <input type="hidden" name="id" value={t.id} />
                <button type="submit" className="text-red-600 hover:text-red-800 text-xs" title="删除">
                  ×
                </button>
              </form>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
