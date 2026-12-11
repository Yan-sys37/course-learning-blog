import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "课程学习展示站",
    template: "%s | 课程学习展示站",
  },
  description: "Web 全栈开发课程的学习笔记、作业展示与项目记录",
};

const navItems = [
  { href: "/", label: "首页" },
  { href: "/categories", label: "分类" },
  { href: "/tags", label: "标签" },
  { href: "/about", label: "关于" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN">
      <head>
        <script
          async
          src="https://cdn.jsdelivr.net/npm/@tencent-ai/workbuddy-analytics@latest/lib/analytics.global.js"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <header className="border-b border-border bg-white sticky top-0 z-20">
          <nav className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="text-lg font-bold text-primary">
              课程学习展示站
            </Link>
            <div className="flex items-center gap-1 sm:gap-4 text-sm">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-2 py-1 text-slate-600 hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/admin"
                className="ml-1 px-3 py-1.5 rounded-md border border-primary text-primary hover:bg-primary hover:text-white transition-colors"
              >
                后台
              </Link>
            </div>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border bg-muted mt-16">
          <div className="max-w-5xl mx-auto px-4 py-8 text-sm text-slate-500">
            <p>课程学习展示站 · 基于 Next.js + Prisma + SQLite 构建</p>
            <p className="mt-1">Web 全栈开发课程 作业 1</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
