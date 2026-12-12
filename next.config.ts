import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* 关闭 Cache Components：本站是动态网站，页面需实时读取数据库。
     参照课程讲义 3.7，采用传统服务端渲染 + revalidatePath 刷新缓存的范式。 */
  cacheComponents: false,
  /* 部署在反向代理后，浏览器请求的 Origin 是网关域名，与内部 Host 不一致，
     会被 Server Action 的域名校验拒绝（Invalid Server Actions request）。
     把网关域名加入白名单，保证评论、登录等表单提交在部署环境可用。 */
  experimental: {
    serverActions: {
      allowedOrigins: ["course-learning-blog.app.workbuddy.host", "*.workbuddy.host"],
    },
  },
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
