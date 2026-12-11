// 新建文章
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { createPost } from "../../../actions";
import PostEditor from "@/components/PostEditor";

export const metadata = { title: "新建文章" };

export default async function NewPostPage() {
  const categories = await prisma.category.findMany({
    select: { id: true, name: true },
    orderBy: { id: "asc" },
  });

  return (
    <div>
      <Link href="/admin/posts" className="text-sm text-slate-500 hover:text-primary mb-4 inline-block">
        ← 文章列表
      </Link>
      <h1 className="text-2xl font-bold mb-6">新建文章</h1>
      <div className="border border-border rounded-xl p-6 bg-white">
        <PostEditor action={createPost} categories={categories} />
      </div>
    </div>
  );
}
