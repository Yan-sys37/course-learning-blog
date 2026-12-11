"use server";

// 后台全部写操作：Server Actions 直写数据库（参照 examples/fullstack-app/app/actions.ts）
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verifyPassword, createSession, clearSession } from "@/lib/auth";

/* ---------------- 认证 ---------------- */

export async function login(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  if (!verifyPassword(password)) {
    redirect("/admin/login?error=1");
  }
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await clearSession();
  redirect("/admin/login");
}

/* ---------------- 工具 ---------------- */

// 把逗号分隔的标签名连接成现有标签，不存在则创建
async function connectTags(tagString: string) {
  const names = [...new Set(
    tagString
      .split(/[,，]/)
      .map((s) => s.trim())
      .filter(Boolean),
  )];
  const ids: number[] = [];
  for (const name of names) {
    const tag = await prisma.tag.upsert({ where: { name }, update: {}, create: { name } });
    ids.push(tag.id);
  }
  return ids;
}

function slugify(value: string, fallback: string): string {
  const s = value.trim().toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]+/g, "-").replace(/^-|-$/g, "");
  return s || fallback;
}

function refreshPublicPages() {
  revalidatePath("/");
  revalidatePath("/categories");
  revalidatePath("/tags");
  revalidatePath("/about");
}

/* ---------------- 文章 ---------------- */

export async function createPost(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim() || content.slice(0, 120);
  const status = formData.get("status") === "published" ? "published" : "draft";
  const categoryIdRaw = String(formData.get("categoryId") ?? "");
  const tagString = String(formData.get("tags") ?? "");

  if (!title || !content) throw new Error("标题和正文不能为空");

  // slug 唯一性处理
  let slug = slugify(title, `post-${Date.now()}`);
  const exists = await prisma.post.findUnique({ where: { slug } });
  if (exists) slug = `${slug}-${Date.now()}`;

  await prisma.post.create({
    data: {
      title,
      slug,
      excerpt,
      content,
      status,
      publishedAt: status === "published" ? new Date() : null,
      categoryId: categoryIdRaw ? Number(categoryIdRaw) : null,
      tags: { connect: (await connectTags(tagString)).map((id) => ({ id })) },
    },
  });

  refreshPublicPages();
  revalidatePath("/admin/posts");
  redirect("/admin/posts");
}

export async function updatePost(formData: FormData) {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim() || content.slice(0, 120);
  const status = formData.get("status") === "published" ? "published" : "draft";
  const categoryIdRaw = String(formData.get("categoryId") ?? "");
  const tagString = String(formData.get("tags") ?? "");

  if (!Number.isInteger(id) || !title || !content) throw new Error("参数不完整");

  const current = await prisma.post.findUnique({ where: { id } });
  if (!current) throw new Error("文章不存在");

  // 从草稿转发布时补齐发布时间
  const publishedAt =
    status === "published" ? (current.publishedAt ?? new Date()) : current.publishedAt;

  await prisma.post.update({
    where: { id },
    data: {
      title,
      excerpt,
      content,
      status,
      publishedAt,
      categoryId: categoryIdRaw ? Number(categoryIdRaw) : null,
      tags: { set: (await connectTags(tagString)).map((cid) => ({ id: cid })) },
    },
  });

  refreshPublicPages();
  revalidatePath(`/posts/${current.slug}`);
  revalidatePath("/admin/posts");
  redirect("/admin/posts");
}

export async function deletePost(formData: FormData) {
  const id = Number(formData.get("id"));
  if (Number.isInteger(id)) await prisma.post.delete({ where: { id } });
  refreshPublicPages();
  revalidatePath("/admin/posts");
}

/* ---------------- 分类 ---------------- */

export async function createCategory(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) throw new Error("分类名不能为空");
  let slug = slugify(name, `category-${Date.now()}`);
  if (await prisma.category.findUnique({ where: { slug } })) slug = `${slug}-${Date.now()}`;
  await prisma.category.create({ data: { name, slug } });
  refreshPublicPages();
  revalidatePath("/admin/categories");
}

export async function deleteCategory(formData: FormData) {
  const id = Number(formData.get("id"));
  if (Number.isInteger(id)) await prisma.category.delete({ where: { id } });
  refreshPublicPages();
  revalidatePath("/admin/categories");
}

/* ---------------- 标签 ---------------- */

export async function createTag(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) throw new Error("标签名不能为空");
  await prisma.tag.upsert({ where: { name }, update: {}, create: { name } });
  refreshPublicPages();
  revalidatePath("/admin/tags");
}

export async function deleteTag(formData: FormData) {
  const id = Number(formData.get("id"));
  if (Number.isInteger(id)) await prisma.tag.delete({ where: { id } });
  refreshPublicPages();
  revalidatePath("/admin/tags");
}

/* ---------------- 评论 ---------------- */

export async function deleteComment(formData: FormData) {
  const id = Number(formData.get("id"));
  const slug = String(formData.get("slug") ?? "");
  if (Number.isInteger(id)) await prisma.comment.delete({ where: { id } });
  if (slug) revalidatePath(`/posts/${slug}`);
  revalidatePath("/admin/comments");
  refreshPublicPages();
}
