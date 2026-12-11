// 编辑文章
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { updatePost } from "../../../actions";
import PostEditor from "@/components/PostEditor";

export const metadata = { title: "编辑文章" };

type Params = Promise<{ id: string }>;

export default async function EditPostPage({ params }: { params: Params }) {
  const { id } = await params;
  const [post, categories] = await Promise.all([
    prisma.post.findUnique({ where: { id: Number(id) }, include: { category: true, tags: true } }),
    prisma.category.findMany({ select: { id: true, name: true }, orderBy: { id: "asc" } }),
  ]);
  if (!post) notFound();

  return (
    <div>
      <Link href="/admin/posts" className="text-sm text-slate-500 hover:text-primary mb-4 inline-block">
        ← 文章列表
      </Link>
      <h1 className="text-2xl font-bold mb-6">编辑文章</h1>
      <div className="border border-border rounded-xl p-6 bg-white">
        <PostEditor
          action={updatePost}
          categories={categories}
          initial={{
            id: post.id,
            title: post.title,
            excerpt: post.excerpt,
            content: post.content,
            status: post.status,
            categoryId: post.categoryId,
            tags: post.tags.map((t) => t.name).join(", "),
          }}
        />
      </div>
    </div>
  );
}
