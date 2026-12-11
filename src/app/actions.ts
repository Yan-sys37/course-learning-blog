"use server";

// 前台写操作：访客提交评论
// 参照讲义 3.7 Server Actions：服务端函数直接操作数据库，无需手写 API 路由
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function addComment(formData: FormData) {
  const postId = Number(formData.get("postId"));
  const slug = String(formData.get("slug") ?? "");
  const author = String(formData.get("author") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();

  // 字段校验（讲义作业扩展项）
  if (!Number.isInteger(postId) || !author || !content) {
    throw new Error("评论内容不完整");
  }
  if (author.length > 40 || content.length > 500) {
    throw new Error("评论内容过长");
  }

  await prisma.comment.create({
    data: { postId, author, content },
  });

  // 评论直接显示，刷新详情页让新评论立即出现
  revalidatePath(`/posts/${slug}`);
}
