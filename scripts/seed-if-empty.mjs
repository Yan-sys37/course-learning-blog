// 部署环境启动前检查：数据库为空时才填充种子数据，避免覆盖已有评论
import { PrismaClient } from "@prisma/client";
import { execSync } from "node:child_process";

const prisma = new PrismaClient();

try {
  const count = await prisma.post.count();
  if (count === 0) {
    console.log("数据库为空，执行种子数据初始化…");
    execSync("node scripts/seed.mjs", { stdio: "inherit" });
  } else {
    console.log(`数据库已有 ${count} 篇文章，跳过初始化。`);
  }
} catch (e) {
  // 表不存在时先执行迁移，再填充
  console.log("检测不到数据表，先执行迁移…");
  execSync("npx prisma migrate deploy", { stdio: "inherit" });
  execSync("node scripts/seed.mjs", { stdio: "inherit" });
} finally {
  await prisma.$disconnect();
}
