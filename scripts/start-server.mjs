// 部署沙箱启动入口
// 沙箱不展开 shell 变量（$PORT 无效），因此用 Node 读取 PORT 并拉起服务
import { spawnSync, spawn } from "node:child_process";

const port = process.env.PORT || "3000";
console.log(`[start] 使用端口 ${port}`);

// 1. 建表（幂等，已有表则跳过）
let r = spawnSync("npx", ["prisma", "migrate", "deploy"], {
  stdio: "inherit",
  shell: true,
});
if (r.status !== 0) {
  console.error("[start] 数据库迁移失败");
  process.exit(1);
}

// 2. 空库时填充种子数据（不影响已有评论）
r = spawnSync("node", ["scripts/seed-if-empty.mjs"], {
  stdio: "inherit",
  shell: true,
});
if (r.status !== 0) {
  console.error("[start] 种子数据初始化失败");
  process.exit(1);
}

// 3. 启动 Next.js，监听 0.0.0.0 与指定端口
// 部署沙箱不会上传 .next 构建产物，next start 无法直接运行；
// 改用 dev 模式按需编译，省去安装阶段的 npm run build，避免部署超时。
console.log("[start] 启动 Next.js 服务（dev 模式，按需编译）…");
const server = spawn(
  "npx",
  ["next", "dev", "-H", "0.0.0.0", "-p", String(port)],
  { stdio: "inherit", shell: true, env: process.env },
);

server.on("exit", (code, signal) => {
  if (signal) console.log(`[start] 服务被信号 ${signal} 终止`);
  process.exit(code ?? 0);
});
