// 评论管理：删除评论（本站评论直接显示，无需审核）
import { prisma } from "@/lib/prisma";
import { deleteComment } from "../../actions";

export const metadata = { title: "评论管理" };

export default async function AdminCommentsPage() {
  const comments = await prisma.comment.findMany({
    orderBy: { createdAt: "desc" },
    include: { post: { select: { title: true, slug: true } } },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">评论管理（{comments.length}）</h1>

      {comments.length === 0 ? (
        <div className="border border-dashed border-border rounded-xl py-16 text-center text-slate-500">
          暂无评论
        </div>
      ) : (
        <div className="space-y-4">
          {comments.map((c) => (
            <div key={c.id} className="border border-border rounded-xl p-5 bg-white">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{c.author}</span>
                  <span className="text-xs text-slate-400">{c.createdAt.toISOString().slice(0, 10)}</span>
                </div>
                <form action={deleteComment}>
                  <input type="hidden" name="id" value={c.id} />
                  <input type="hidden" name="slug" value={c.post.slug} />
                  <button type="submit" className="text-red-600 hover:underline text-sm">
                    删除
                  </button>
                </form>
              </div>
              <p className="text-sm text-slate-700 whitespace-pre-wrap mb-3">{c.content}</p>
              <a href={`/posts/${c.post.slug}#comments`} className="text-xs text-primary hover:underline">
                来自：{c.post.title}
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
