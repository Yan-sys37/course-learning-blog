import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* 关闭 Cache Components：本站是动态网站，页面需实时读取数据库。
     参照课程讲义 3.7，采用传统服务端渲染 + revalidatePath 刷新缓存的范式。 */
  cacheComponents: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
