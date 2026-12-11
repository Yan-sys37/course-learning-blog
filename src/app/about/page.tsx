// 关于页：站点介绍与技术说明
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "关于" };

export default async function AboutPage() {
  const [postCount, commentCount, categoryCount, tagCount] = await Promise.all([
    prisma.post.count({ where: { status: "published" } }),
    prisma.comment.count(),
    prisma.category.count(),
    prisma.tag.count(),
  ]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">关于本站</h1>
      <div className="prose-none space-y-6 text-slate-700 leading-relaxed">
        <p>
          这是一个 Web 全栈开发课程的学习展示站，用于沉淀课堂笔记、展示作业成果与记录项目实践。
          站点内容覆盖从互联网基础、HTTP 协议、HTML/CSS、JavaScript/TypeScript，到 Vue 3、React、
          元框架渲染策略、Prisma 数据库，再到全栈实战与移动 WebView 的完整课程脉络。
        </p>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-3">数据统计</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "篇文章", value: postCount },
              { label: "个分类", value: categoryCount },
              { label: "个标签", value: tagCount },
              { label: "条评论", value: commentCount },
            ].map((s) => (
              <div key={s.label} className="border border-border rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-primary">{s.value}</div>
                <div className="text-sm text-slate-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-3">技术实现</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>框架</strong>：Next.js 16 App Router，服务端组件直读数据库。</li>
            <li><strong>数据层</strong>：Prisma 6 + SQLite，类型安全的 ORM 访问。</li>
            <li><strong>写操作</strong>：Server Actions，表单直接调用服务端函数并刷新缓存。</li>
            <li><strong>认证</strong>：环境变量密码 + HttpOnly Cookie 会话。</li>
            <li><strong>样式</strong>：Tailwind CSS 4 响应式布局。</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-3">课程作业说明</h2>
          <p>
            本站为课程作业 1 的提交成果，完整实现动态网站的内容管理闭环：访客可浏览、搜索、评论，
            博主可登录后管理文章、分类、标签与评论。所有内容均持久化于 SQLite 数据库。
            技术细节与运行方式见项目 README。
          </p>
        </section>

        <Link href="/" className="inline-block mt-4 px-5 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">
          开始浏览文章
        </Link>
      </div>
    </div>
  );
}
