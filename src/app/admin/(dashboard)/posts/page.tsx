// 文章管理：列表、删除、进入新建/编辑
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deletePost } from "../../actions";

export const metadata = { title: "文章管理" };

export default async function AdminPostsPage() {
  const posts = await prisma.post.findMany({
    orderBy: { updatedAt: "desc" },
    include: { category: true, tags: true, _count: { select: { comments: true } } },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">文章管理</h1>
        <Link
          href="/admin/posts/new"
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors text-sm"
        >
          + 新建文章
        </Link>
      </div>

      <div className="border border-border rounded-xl bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted text-slate-600">
              <tr>
                <th className="text-left px-4 py-3">标题</th>
                <th className="text-left px-4 py-3 hidden sm:table-cell">分类</th>
                <th className="text-left px-4 py-3">状态</th>
                <th className="text-right px-4 py-3">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {posts.map((p) => (
                <tr key={p.id} className="hover:bg-muted/50">
                  <td className="px-4 py-3">
                    <div className="font-medium">{p.title}</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {p.views} 次阅读 · {p._count.comments} 条评论 · {p.tags.map((t) => `#${t.name}`).join(" ")}
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell text-slate-600">
                    {p.category?.name ?? "未分类"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs ${
                        p.status === "published"
                          ? "bg-green-50 text-green-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {p.status === "published" ? "已发布" : "草稿"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-3">
                      <Link href={`/admin/posts/${p.id}`} className="text-primary hover:underline">
                        编辑
                      </Link>
                      <Link href={`/posts/${p.slug}`} className="text-slate-500 hover:underline">
                        查看
                      </Link>
                      <form action={deletePost}>
                        <input type="hidden" name="id" value={p.id} />
                        <button type="submit" className="text-red-600 hover:underline">
                          删除
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
