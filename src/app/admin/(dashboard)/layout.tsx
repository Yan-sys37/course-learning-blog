// 后台布局（路由组）：统一校验登录状态，登录页不在此组内
import { redirect } from "next/navigation";
import Link from "next/link";
import { isAuthenticated } from "@/lib/auth";
import { logout } from "../actions";

const links = [
  { href: "/admin", label: "仪表盘" },
  { href: "/admin/posts", label: "文章管理" },
  { href: "/admin/categories", label: "分类管理" },
  { href: "/admin/tags", label: "标签管理" },
  { href: "/admin/comments", label: "评论管理" },
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAuthenticated())) redirect("/admin/login");

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row gap-6">
        <aside className="sm:w-48 shrink-0">
          <div className="text-lg font-bold text-primary mb-4">管理后台</div>
          <nav className="flex sm:flex-col gap-1 flex-wrap">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="px-3 py-2 rounded-md text-sm text-slate-600 hover:bg-muted hover:text-primary transition-colors"
              >
                {l.label}
              </Link>
            ))}
            <Link href="/" className="px-3 py-2 rounded-md text-sm text-slate-500 hover:bg-muted mt-2">
              ← 返回前台
            </Link>
            <form action={logout} className="mt-2">
              <button
                type="submit"
                className="w-full text-left px-3 py-2 rounded-md text-sm text-red-600 hover:bg-red-50"
              >
                退出登录
              </button>
            </form>
          </nav>
        </aside>
        <section className="flex-1 min-w-0">{children}</section>
      </div>
    </div>
  );
}
