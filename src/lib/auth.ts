// 简易密码登录：密码来自环境变量，会话存入 HttpOnly Cookie
// 参照讲义 2.2.8 认证概念；HttpOnly 降低 XSS 窃取风险
import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "admin_session";

// 用密码派生一个固定令牌作为会话值（不直接存放明文密码）
function sessionToken(): string {
  const password = process.env.ADMIN_PASSWORD ?? "admin123";
  return createHmac("sha256", password).update("course-blog-session").digest("hex");
}

export function verifyPassword(input: string): boolean {
  const password = process.env.ADMIN_PASSWORD ?? "admin123";
  // 定长比较，避免时序攻击
  const a = Buffer.from(input);
  const b = Buffer.from(password);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return store.get(COOKIE_NAME)?.value === sessionToken();
}

export async function createSession(): Promise<void> {
  const store = await cookies();
  store.set(COOKIE_NAME, sessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 小时
  });
}

export async function clearSession(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}
