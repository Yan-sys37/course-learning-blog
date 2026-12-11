"use client";

// 文章编辑器：客户端组件，提供 Markdown 实时预览切换
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type CategoryOption = { id: number; name: string };

export default function PostEditor({
  action,
  categories,
  initial,
}: {
  action: (formData: FormData) => Promise<void>;
  categories: CategoryOption[];
  initial?: {
    id: number;
    title: string;
    excerpt: string;
    content: string;
    status: string;
    categoryId: number | null;
    tags: string;
  };
}) {
  const [showPreview, setShowPreview] = useState(false);
  const [content, setContent] = useState(initial?.content ?? "");

  return (
    <form action={action} className="space-y-5">
      {initial && <input type="hidden" name="id" value={initial.id} />}

      <div>
        <label className="block text-sm font-medium mb-1.5">标题 *</label>
        <input
          name="title"
          required
          defaultValue={initial?.title}
          placeholder="文章标题"
          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1.5">摘要</label>
        <input
          name="excerpt"
          defaultValue={initial?.excerpt}
          placeholder="留空则自动截取正文前 120 字"
          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1.5">分类</label>
          <select
            name="categoryId"
            defaultValue={initial?.categoryId ?? ""}
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40"
          >
            <option value="">未分类</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">状态</label>
          <select
            name="status"
            defaultValue={initial?.status ?? "draft"}
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40"
          >
            <option value="draft">草稿</option>
            <option value="published">发布</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1.5">标签（用逗号分隔）</label>
        <input
          name="tags"
          defaultValue={initial?.tags}
          placeholder="例如：Vue3, 前端框架, 笔记"
          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-sm font-medium">正文（Markdown）*</label>
          <button
            type="button"
            onClick={() => setShowPreview((v) => !v)}
            className="text-sm text-primary hover:underline"
          >
            {showPreview ? "编辑" : "预览"}
          </button>
        </div>
        {showPreview ? (
          <>
            <input type="hidden" name="content" value={content} />
            <div className="markdown border border-border rounded-lg p-5 min-h-[300px] bg-white">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{content || "*（暂无内容）*"}</ReactMarkdown>
            </div>
          </>
        ) : (
          <textarea
            name="content"
            required
            rows={16}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="用 Markdown 编写正文…"
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40 font-mono text-sm resize-y"
          />
        )}
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          className="px-6 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
        >
          保存
        </button>
        <a
          href="/admin/posts"
          className="px-6 py-2.5 border border-border rounded-lg hover:bg-muted transition-colors"
        >
          取消
        </a>
      </div>
    </form>
  );
}
