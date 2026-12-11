// 分类管理
import { prisma } from "@/lib/prisma";
import { createCategory, deleteCategory } from "../../actions";

export const metadata = { title: "分类管理" };

export default async function AdminCategoriesPage() {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { posts: true } } },
    orderBy: { id: "asc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">分类管理</h1>

      <div className="border border-border rounded-xl p-5 bg-white mb-6">
        <h2 className="font-medium mb-3">新增分类</h2>
        <form action={createCategory} className="flex gap-2">
          <input
            name="name"
            required
            placeholder="分类名称"
            className="flex-1 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          <button type="submit" className="px-5 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark">
            添加
          </button>
        </form>
      </div>

      <div className="border border-border rounded-xl bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted text-slate-600">
            <tr>
              <th className="text-left px-4 py-3">名称</th>
              <th className="text-left px-4 py-3">标识</th>
              <th className="text-left px-4 py-3">文章数</th>
              <th className="text-right px-4 py-3">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {categories.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 font-medium">{c.name}</td>
                <td className="px-4 py-3 text-slate-500">{c.slug}</td>
                <td className="px-4 py-3 text-slate-500">{c._count.posts}</td>
                <td className="px-4 py-3 text-right">
                  <form action={deleteCategory}>
                    <input type="hidden" name="id" value={c.id} />
                    <button type="submit" className="text-red-600 hover:underline">
                      删除
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
