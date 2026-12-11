"use client";

// 评论表单：客户端组件，提交后重置输入框
// Server Action 作为 prop 传入，保持服务端直写数据库的范式
import { useRef } from "react";
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="px-5 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark disabled:opacity-50 transition-colors"
    >
      {pending ? "提交中…" : "发表评论"}
    </button>
  );
}

export default function CommentForm({
  postId,
  slug,
  action,
}: {
  postId: number;
  slug: string;
  action: (formData: FormData) => Promise<void>;
}) {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form
      ref={formRef}
      action={async (formData) => {
        await action(formData);
        formRef.current?.reset();
      }}
      className="space-y-3"
    >
      <input type="hidden" name="postId" value={postId} />
      <input type="hidden" name="slug" value={slug} />
      <input
        name="author"
        required
        maxLength={40}
        placeholder="你的昵称"
        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40"
      />
      <textarea
        name="content"
        required
        maxLength={500}
        rows={4}
        placeholder="写下你的想法…（最多 500 字）"
        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40 resize-y"
      />
      <div className="flex justify-end">
        <SubmitButton />
      </div>
    </form>
  );
}
