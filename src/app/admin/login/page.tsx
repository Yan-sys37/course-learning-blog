// 登录页：简易密码登录（密码来自环境变量 ADMIN_PASSWORD）
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { login } from "../actions";

export const metadata = { title: "后台登录" };

type SearchParams = Promise<{ error?: string }>;

export default async function LoginPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  if (await isAuthenticated()) redirect("/admin");

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="border border-border rounded-xl p-8 bg-white shadow-sm">
        <h1 className="text-2xl font-bold mb-2">后台登录</h1>
        <p className="text-sm text-slate-500 mb-6">输入管理员密码以进入内容管理后台。</p>

        {params.error && (
          <div className="mb-4 px-4 py-3 rounded-lg bg-red-50 text-red-700 text-sm">
            密码错误，请重试。
          </div>
        )}

        <form action={login} className="space-y-4">
          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1.5">
              管理员密码
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoFocus
              placeholder="请输入密码"
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
          >
            登录
          </button>
        </form>

        <p className="mt-5 text-xs text-slate-400 text-center">
          默认密码见 .env 中的 ADMIN_PASSWORD（本地演示用）
        </p>
      </div>
      <div className="text-center mt-6">
        <Link href="/" className="text-sm text-slate-500 hover:text-primary">
          ← 返回网站首页
        </Link>
      </div>
    </div>
  );
}
