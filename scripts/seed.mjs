// 种子数据：按课程 14 讲生成示例笔记，开箱即可演示
// 参照 examples/fullstack-app/scripts/seed.mjs
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const lessons = [
  {
    title: "课程导言与互联网概述：Web 是如何运转的",
    slug: "intro-to-web",
    category: "课程笔记",
    tags: ["导言", "互联网"],
    excerpt: "从一次浏览器请求出发，认识客户端、服务器、DNS 与 URL 的关系，建立整门课程的知识地图。",
    content: `# 课程导言与互联网概述

## 一句话理解 Web
Web 是运行在互联网之上的信息系统：浏览器（客户端）通过 HTTP 协议向服务器请求资源，服务器返回 HTML、CSS、JavaScript 等内容，浏览器再渲染成页面。

## 关键角色
- **客户端**：发起请求、渲染页面、执行前端脚本。
- **服务器**：接收请求、处理业务逻辑、查询数据库、返回响应。
- **DNS**：把人类可读的域名解析为服务器 IP 地址。
- **URL**：定位网络资源的地址，包含协议、主机、路径与查询参数。

## 一次请求的过程
1. 用户在浏览器输入 URL，浏览器先查询 DNS 得到 IP。
2. 浏览器与服务器建立 TCP 连接（HTTPS 还会进行 TLS 握手）。
3. 浏览器发送 HTTP 请求报文。
4. 服务器处理请求并返回 HTTP 响应报文。
5. 浏览器解析 HTML、加载 CSS/JS，最终渲染页面。

> 这门课随后会沿着这条链路，逐层深入协议、页面、脚本、框架与全栈实战。

## 学习要点

- **Web ≠ Internet**：Internet 是全球互联的网络基础设施，Web 只是运行在它之上的一种信息服务（还有邮件、FTP、即时通讯等）。
- **客户端与服务器是相对角色**：浏览器是客户端，服务器也可能成为另一台服务器的客户端，角色取决于在一次交互中谁发起请求。
- **资源的概念**：页面不是单一文件，而是 HTML 文档加上 CSS、JavaScript、图片等一组资源的集合。

## 易错点辨析

| 常见误解 | 正确理解 |
| --- | --- |
| 输入网址就是直接连到服务器 | 先经过 DNS 解析得到 IP，再建立 TCP 连接 |
| HTTP 负责把数据"送"到服务器 | HTTP 只定义报文格式与交互规则，真正传输靠下层 TCP |
| URL 中的域名大小写敏感 | 域名不区分大小写，但路径部分在多数服务器上区分 |

## 小结

一次 Web 请求的本质是：**域名解析 → 建立连接 → 发送请求 → 返回响应 → 浏览器渲染**。后续所有知识——协议、HTML/CSS、JavaScript、框架、数据库——都是在这条链路的某个环节上展开。

## 思考题

1. 在浏览器输入 \`https://example.com\` 后，从按下回车到页面显示，中间发生了哪些步骤？尝试按时间顺序完整复述。
2. 如果 DNS 解析失败，浏览器会返回什么错误？这与服务器返回 404 有什么本质区别？`,
  },
  {
    title: "数据通信、网络协议与 Internet 基础",
    slug: "network-basics",
    category: "课程笔记",
    tags: ["网络", "HTTP"],
    excerpt: "理解分层模型、TCP/IP 协议族与常用网络命令，知道数据在网络中如何被封装与传输。",
    content: `# 数据通信与网络协议

## 分层模型的意义
网络协议采用分层设计，每一层只关心自己的职责，通过接口与上下层协作。经典 TCP/IP 模型分为四层：

| 层次 | 主要协议 | 作用 |
| --- | --- | --- |
| 应用层 | HTTP、DNS、FTP | 面向具体应用 |
| 传输层 | TCP、UDP | 端到端的可靠或快速传输 |
| 网络层 | IP、ICMP | 寻址与路由 |
| 链路层 | Ethernet、Wi-Fi | 相邻节点之间的帧传输 |

## TCP 与 UDP
- **TCP**：面向连接、可靠传输、有流量控制与拥塞控制，适合网页、文件传输。
- **UDP**：无连接、开销小、不保证送达，适合实时音视频、DNS 查询。

## 常用网络命令
\`ping\` 测试连通性，\`ipconfig\`/\`ifconfig\` 查看本地网络配置，\`traceroute\` 查看路由路径，\`curl\` 直接发起 HTTP 请求观察响应。

这些命令是排查网络问题的第一线工具。

## 数据封装与解封装

发送数据时，信息从应用层向下逐层打包，每层加上自己的"头部标签"（封装）；接收时则自下而上逐层拆开（解封装）：

\`\`\`
应用数据 → [TCP头|数据] → [IP头|TCP头|数据] → [以太网头|...|以太网尾]
   发送方：逐层封装  ↓                    ↑ 接收方：逐层解封装
\`\`\`

- **报文（segment）**：传输层的数据单元。
- **数据包（packet）**：网络层的数据单元。
- **帧（frame）**：链路层的数据单元。

## TCP 三次握手

建立连接时，客户端与服务器通过三次交互确认双方收发能力正常：

1. **SYN**：客户端发送连接请求。
2. **SYN-ACK**：服务器确认并回送自己的连接请求。
3. **ACK**：客户端确认，连接建立。

> 为什么是三次而不是两次？两次无法让服务器确认"客户端已收到自己的响应"，可能导致失效的连接请求占用资源。

## 易错点辨析

| 常见误解 | 正确理解 |
| --- | --- |
| TCP 一定比 UDP 快 | TCP 有可靠性开销，追求速度的实时场景常用 UDP |
| IP 协议负责可靠传输 | 可靠性由 TCP 负责，IP 只负责寻址与尽力而为的投递 |
| 局域网 IP 可以直接访问互联网 | 需要 NAT 网关把私有地址转换为公网地址 |

## 小结

分层模型把复杂的网络通信拆成可独立理解的模块：应用层管"说什么"，传输层管"可靠送达"，网络层管"去哪里"，链路层管"本地如何传"。理解分层，就理解了网络排障的思路——从上到下逐层定位。

## 思考题

1. 用 \`ping\` 能通但网页打不开，问题最可能出在哪一层？如何进一步排查？
2. 为什么实时视频会议宁愿丢包也不愿用 TCP 重传？`,
  },
  {
    title: "Git 与 AI 编程助手：版本控制与协作",
    slug: "git-and-ai",
    category: "课程笔记",
    tags: ["Git", "AI"],
    excerpt: "掌握 Git 的工作区、暂存区与提交历史，理解 AI 编程助手的三端形态与声明规范。",
    content: `# Git 与 AI 编程助手

## Git 的三个区域
- **工作区**：你正在编辑的文件。
- **暂存区**：\`git add\` 后将改动放入，等待提交。
- **版本库**：\`git commit\` 将暂存区内容记录为一次不可变的提交。

常用命令：\`git status\` 看状态，\`git add\` 暂存，\`git commit -m "msg"\` 提交，\`git log --oneline\` 查看历史，\`git branch\` 与 \`git merge\` 管理分支。

## 好提交的习惯
每次提交只做一件事，提交信息说明「做了什么」与「为什么」。例如 \`feat: 添加文章搜索功能\`、\`fix: 修复评论时间显示\`。

## AI 编程助手
AI 工具分为 IDE 插件、CLI Agent、桌面版 Agent 三端形态。课程强调 **可用 AI、须声明、能解释** 三原则：使用 AI 辅助开发是允许的，但必须在 \`AI_USAGE.md\` 中如实说明使用方式，并且自己要能解释提交的代码。

## 分支管理实战

分支让不同任务互不干扰。典型工作流：

\`\`\`bash
git checkout -b feature/search     # 从当前分支新建并切换
# ... 开发与提交 ...
git checkout main                  # 回到主干
git merge feature/search           # 合并回主干
git branch -d feature/search       # 删除已合并分支
\`\`\`

合并冲突发生时，Git 会在文件中用 \`<<<<<<<\` / \`=======\` / \`>>>>>>>\` 标出两段改动，人工取舍后 \`git add\` 并 \`git commit\` 完成合并。

## git log 的实用技巧

\`\`\`bash
git log --oneline --graph --all    # 图形化查看所有分支历史
git log -5                         # 只看最近 5 次提交
git show <commit>                  # 查看某次提交的完整改动
\`\`\`

## 易错点辨析

| 常见误解 | 正确理解 |
| --- | --- |
| \`git add .\` 会提交所有文件 | 它只把改动放进暂存区，还需 \`git commit\` 才真正记录 |
| 提交信息随便写不影响评分 | 作业明确把提交历史纳入评分，应说明做了什么、为什么 |
| 用了 AI 就等于抄袭 | 规则允许用 AI，但必须声明且自己能解释代码 |

## 小结

Git 的核心价值是让每一次改动都可追溯、可回滚。对课程作业而言，一个逻辑清晰的提交历史本身就是展示开发过程的证据——这也是本展示站按初始化、数据模型、前台、后台、文档、部署分阶段提交的原因。

## 思考题

1. \`git reset\` 与 \`git revert\` 都能撤销，它们对提交历史的影响有何不同？
2. 如果你用 AI 生成了一段看不懂的 Server Action 代码，按课程三原则应该怎么处理？`,
  },
  {
    title: "WWW 架构与 HTTP：请求、响应与状态码",
    slug: "www-and-http",
    category: "课程笔记",
    tags: ["HTTP", "Web"],
    excerpt: "拆解 HTTP 报文结构、方法、状态码与 Cookie 机制，理解无状态协议如何支撑有状态的 Web 应用。",
    content: `# WWW 架构与 HTTP

## HTTP 报文
请求报文包含请求行（方法、路径、版本）、请求头与请求体；响应报文包含状态行（版本、状态码、原因短语）、响应头与响应体。

## 常见方法
GET 获取资源，POST 提交数据，PUT 更新资源，DELETE 删除资源，PATCH 部分更新。

## 状态码速记
- 2xx：成功（200 OK、201 Created）
- 3xx：重定向（301 永久、302 临时）
- 4xx：客户端错误（404 Not Found、400 Bad Request）
- 5xx：服务端错误（500 Internal Server Error）

## Cookie 与会话
HTTP 本身无状态。服务器通过 \`Set-Cookie\` 响应头向浏览器写入标识，浏览器后续请求自动携带 Cookie，从而维持登录等状态。HttpOnly Cookie 不能被 JavaScript 读取，可降低 XSS 风险。

## 一次完整的报文交互

客户端请求：

\`\`\`http
GET /posts/intro-to-web HTTP/1.1
Host: example.com
Cookie: admin_session=abc123
Accept: text/html
\`\`\`

服务器响应：

\`\`\`http
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Set-Cookie: theme=dark; HttpOnly
Content-Length: 1234
\`\`\`

请求头携带上下文信息（Cookie、浏览器类型），响应头告诉浏览器如何处理内容（类型、缓存、Cookie）。

## HTTPS 与 TLS

HTTPS = HTTP + TLS。TLS 在传输层之上建立加密通道，通过证书验证服务器身份，并对报文加密，防止中间人窃听与篡改。默认端口 443（HTTP 为 80）。

## Cookie、Session 与 Token

| 机制 | 存储位置 | 特点 |
| --- | --- | --- |
| Cookie | 浏览器 | 随请求自动携带，可设 HttpOnly 防 XSS |
| Session | 服务器 | 状态在服务端，需通过 Session ID 关联 |
| Token（JWT） | 客户端 | 自包含、无状态，适合分布式 |

本站采用「环境变量密码 + HMAC 签名的 HttpOnly Cookie」实现最简认证，兼顾安全与实现成本。

## 易错点辨析

| 常见误解 | 正确理解 |
| --- | --- |
| 301 和 302 都是临时跳转 | 301 是永久重定向，302 是临时重定向 |
| 401 和 403 含义相同 | 401 是未认证，403 是已认证但无权限 |
| GET 也能安全传敏感数据 | GET 参数出现在 URL 与日志中，敏感数据应用 POST |

## 小结

HTTP 是无状态的请求-响应协议，Cookie 与会话机制弥补了这一点。理解报文结构与状态码，就能看懂浏览器开发者工具 Network 面板里的每一次交互。

## 思考题

1. 为什么后台登录要把会话 Cookie 设为 HttpOnly？如果不设置会有什么风险？
2. 刷新页面后仍处于登录状态，背后发生了什么？`,
  },
  {
    title: "HTML 与 CSS：结构、样式与盒模型",
    slug: "html-css",
    category: "课程笔记",
    tags: ["HTML", "CSS"],
    excerpt: "从语义化标签到盒模型与 Flex/Grid 布局，掌握构建页面结构与视觉呈现的基础。",
    content: `# HTML 与 CSS

## 语义化 HTML
使用 \`<header>\`、\`<nav>\`、\`<main>\`、\`<article>\`、\`<footer>\` 等语义标签，让页面结构清晰，有利于可访问性与 SEO。

## 盒模型
每个元素都是一个盒子，由内容（content）、内边距（padding）、边框（border）、外边距（margin）组成。\`box-sizing: border-box\` 让宽度包含 padding 与 border，布局计算更直观。

## 布局演进
- **普通流**：元素按文档顺序排列。
- **浮动**：早期用于图文环绕，副作用多。
- **Flexbox**：一维布局，适合导航栏、按钮组。
- **Grid**：二维布局，适合整体页面骨架与卡片网格。

## 响应式设计
通过媒体查询 \`@media\`、相对单位与弹性布局，让页面在手机、平板、桌面都有良好表现。

## 语义化标签速查

| 标签 | 用途 |
| --- | --- |
| \`<header>\` | 页头或区块头部 |
| \`<nav>\` | 导航链接集合 |
| \`<main>\` | 页面主内容（每页一个） |
| \`<article>\` | 独立成篇的内容 |
| \`<section>\` | 主题性分组 |
| \`<footer>\` | 页脚或区块尾部 |

语义化让屏幕阅读器与搜索引擎理解页面结构，是可达性（a11y）与 SEO 的基础。

## CSS 选择器优先级

优先级从高到低：内联样式 > ID 选择器 > 类/属性/伪类 > 元素/伪元素。\`!important\` 会覆盖上述规则，但应谨慎使用。

\`\`\`css
/* 优先级：0-1-1（一个类 + 一个元素） */
.card p { color: #334155; }
/* 优先级：1-0-0（一个 ID），会胜出 */
#intro { color: #4f46e5; }
\`\`\`

## 盒模型计算示例

设置 \`box-sizing: border-box\` 时，声明的宽度包含 padding 与 border：

\`\`\`css
.box {
  width: 300px;
  padding: 20px;
  border: 1px solid #e2e8f0;
  box-sizing: border-box;
}
/* 内容区实际宽度 = 300 - 20*2 - 1*2 = 258px */
\`\`\`

## 响应式断点实践

\`\`\`css
/* 移动优先：默认样式针对小屏 */
.grid { display: block; }
@media (min-width: 640px) {
  .grid { display: grid; grid-template-columns: repeat(2, 1fr); }
}
\`\`\`

本站首页文章卡片正是这种思路：手机上单列、平板起双列。

## 小结

HTML 负责结构，CSS 负责表现。掌握语义化、盒模型与 Flex/Grid 布局，就能搭建出清晰且适配多端的页面。

## 思考题

1. 一个元素设置了 \`width: 200px\` 和 \`padding: 20px\`，在 \`content-box\` 与 \`border-box\` 下总宽度分别是多少？
2. 为什么要移动优先（先写小屏样式）而不是桌面优先？`,
  },
  {
    title: "JavaScript 与 TypeScript：从脚本到类型安全",
    slug: "js-ts",
    category: "课程笔记",
    tags: ["JavaScript", "TypeScript"],
    excerpt: "梳理 JS 核心语法、异步机制，以及 TypeScript 如何用静态类型提升大型项目可维护性。",
    content: `# JavaScript 与 TypeScript

## JavaScript 核心
变量与作用域、函数与闭包、原型与类、数组与对象、事件循环是 JS 的五大基石。异步编程经历 callback → Promise → async/await 的演进。

\`\`\`js
async function loadPost(id) {
  const res = await fetch(\`/api/posts/\${id}\`);
  if (!res.ok) throw new Error("加载失败");
  return res.json();
}
\`\`\`

## 为什么需要 TypeScript
JavaScript 是动态类型语言，错误往往运行时才发现。TypeScript 增加静态类型，在编码阶段就能发现大部分错误：

\`\`\`ts
interface Post {
  id: number;
  title: string;
  published: boolean;
}
function printTitle(post: Post) {
  console.log(post.title);
}
\`\`\`

类型注解、接口、泛型与类型推断让 IDE 补全更准确，重构更安全。

## 事件循环疑难点

JavaScript 是单线程的，靠事件循环调度任务。执行顺序为：**同步代码 → 微任务 → 宏任务**。

\`\`\`js
console.log("1 同步");
setTimeout(() => console.log("4 宏任务"), 0);
Promise.resolve().then(() => console.log("3 微任务"));
console.log("2 同步");
// 输出顺序：1 → 2 → 3 → 4
\`\`\`

常见微任务：Promise 回调、queueMicrotask；常见宏任务：setTimeout、setInterval、事件回调。

## 闭包实战

闭包让函数记住并访问其词法作用域，即使外层函数已执行结束：

\`\`\`js
function makeCounter() {
  let count = 0;
  return () => ++count;
}
const next = makeCounter();
next(); // 1
next(); // 2
\`\`\`

## TypeScript 泛型

泛型让函数或类型在定义时不指定具体类型，使用时再传入：

\`\`\`ts
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}
const n = first([1, 2, 3]);      // number | undefined
const s = first(["a", "b"]);      // string | undefined
\`\`\`

## 易错点辨析

| 常见误解 | 正确理解 |
| --- | --- |
| \`==\` 与 \`===\` 一样 | \`==\` 会做隐式类型转换，应优先用 \`===\` |
| \`let\` 和 \`var\` 作用域相同 | \`var\` 是函数作用域，\`let\` 是块级作用域 |
| TS 编译后类型检查仍生效 | 类型只在编译期检查，运行时是纯 JS |

## 小结

JS 的灵活性来自动态类型与事件驱动，也带来隐式转换、异步时序等陷阱。TypeScript 用静态类型在编码阶段拦截大量错误，尤其适合中大型项目。

## 思考题

1. 为什么 \`setTimeout(fn, 0)\` 不会立即执行？
2. 在什么场景下你会选择 \`any\` 而不是具体类型？这样做的代价是什么？`,
  },
  {
    title: "文本处理与 Web 小结：正则、Markdown 与数据格式",
    slug: "text-processing",
    category: "课程笔记",
    tags: ["文本处理", "Markdown"],
    excerpt: "掌握正则表达式、Markdown 写作与 JSON 数据格式，为后续内容管理打下基础。",
    content: `# 文本处理与 Web 小结

## 正则表达式
正则用于描述字符串模式，常用于校验与提取。例如邮箱校验：

\`\`\`js
const re = /^[\\w.-]+@[\\w.-]+\\.\\w+$/;
re.test("student@example.com"); // true
\`\`\`

## Markdown
Markdown 是轻量级标记语言，用简洁语法表达标题、列表、代码块与链接。本博客的文章正文就使用 Markdown 编写，渲染时转换为 HTML。

## JSON
JSON 是 Web 前后端交换数据的事实标准，语法是 JS 对象字面量的子集，键名必须加双引号。

\`\`\`json
{ "title": "课程笔记", "lessons": 14 }
\`\`\`

这些文本工具贯穿整个 Web 开发流程，是内容处理的瑞士军刀。

## 正则表达式速查

| 语法 | 含义 |
| --- | --- |
| \`\\d\` \`\\w\` \`\\s\` | 数字、单词字符、空白 |
| \`^\` \`$\` | 字符串开始、结束 |
| \`*\` \`+\` \`?\` | 零次以上、一次以上、零或一次 |
| \`{m,n}\` | 出现次数范围 |
| \`[abc]\` | 字符集合 |
| \`(...)\` | 捕获分组 |

贪婪匹配与懒惰匹配：\`.*\` 尽可能多，\`.*?\` 尽可能少。处理 HTML 标签时常用懒惰模式。

## Markdown 常用语法

\`\`\`markdown
# 一级标题
**粗体** 与 *斜体*
- 无序列表项
[链接文字](https://example.com)
> 引用块
\\\`\\\`\\\`js 代码块 \\\`\\\`\\\`
| 表格 | 列 |
| --- | --- |
\`\`\`

本站文章正文全部用 Markdown 编写，由 \`react-markdown\` 在服务端渲染为 HTML。

## JSON 与 JS 对象的区别

\`\`\`js
// JSON：键必须加双引号，是数据格式
const json = '{"name": "课程笔记", "count": 14}';
// JS 对象：键可省略引号，是语言结构
const obj = { name: "课程笔记", count: 14 };

const parsed = JSON.parse(json);   // JSON 字符串 -> 对象
const str = JSON.stringify(obj);   // 对象 -> JSON 字符串
\`\`\`

## 小结

正则擅长模式匹配与提取，Markdown 让内容写作聚焦语义，JSON 是跨语言数据交换的通用格式。三者贯穿 Web 开发的日常。

## 思考题

1. 写一个正则，校验手机号（11 位数字且以 1 开头）。
2. 为什么 \`JSON.parse\` 失败会抛异常？如何安全地解析用户输入的 JSON？`,
  },
  {
    title: "架构演进与 Node.js 生态：从页面到服务",
    slug: "node-ecosystem",
    category: "课程笔记",
    tags: ["Node.js", "架构"],
    excerpt: "回顾 Web 架构从静态页面到前后端分离的演进，理解 Node.js 在服务端开发中的定位。",
    content: `# 架构演进与 Node.js 生态

## 架构演进路线
1. **静态页面**：服务器直接返回 HTML 文件。
2. **服务端渲染**：服务端拼装 HTML（JSP、PHP、ASP）。
3. **前后端分离**：前端 SPA + 后端 RESTful API，通过 JSON 交互。
4. **元框架回归**：Next.js、Nuxt 等框架融合服务端渲染与客户端交互，兼顾首屏性能与开发体验。

## Node.js 的特点
Node.js 基于 V8 引擎，采用事件驱动、非阻塞 I/O，适合高并发 I/O 密集型场景。npm 是全世界最大的包生态。

## 常用工具链
包管理（npm/pnpm）、构建工具（Vite/Turbopack）、代码规范（ESLint/Prettier）、类型检查（TypeScript）构成现代前端工程化的基础设施。

## package.json 关键字段

\`\`\`json
{
  "scripts": { "dev": "next dev", "build": "next build" },
  "dependencies": { "next": "16.5.1" },
  "devDependencies": { "typescript": "^5" }
}
\`\`\`

\`dependencies\` 是运行时依赖，\`devDependencies\` 只在开发/构建时需要。\`package-lock.json\` 锁定精确版本，保证团队与环境安装结果一致。

## npm 脚本的价值

把常用命令写成脚本，统一团队操作：\`npm run dev\` 启动开发，\`npm run build\` 生产构建。本站还自定义了 \`db:migrate\`、\`db:seed\` 等脚本，让数据库初始化一键完成。

## Stream 与背压

Node.js 的 Stream 以流式方式处理数据，避免一次性读入内存。管道操作能优雅处理大文件：

\`\`\`js
import { createReadStream, createWriteStream } from "node:fs";
createReadStream("big.log")
  .pipe(createWriteStream("copy.log"));
\`\`\`

## 工程化工具对照

| 类别 | 代表工具 | 作用 |
| --- | --- | --- |
| 包管理 | npm / pnpm / yarn | 依赖安装与版本管理 |
| 构建 | Vite / Turbopack / webpack | 代码打包与优化 |
| 规范 | ESLint / Prettier | 代码检查与格式化 |
| 类型 | TypeScript | 静态类型检查 |

## 小结

Node.js 把 JavaScript 带到了服务端，事件驱动与非阻塞 I/O 使其擅长高并发场景。现代前端工程化本质是把这些工具编排成稳定、可复现的开发流程。

## 思考题

1. 为什么提交代码时要包含 \`package-lock.json\`，却不包含 \`node_modules\`？
2. 事件循环的非阻塞 I/O 适合什么类型的任务？CPU 密集型任务为什么不适合？`,
  },
  {
    title: "Vue 3：组合式 API 与响应式原理",
    slug: "vue3-basics",
    category: "课程笔记",
    tags: ["Vue3", "前端框架"],
    excerpt: "学习 Vue 3 的响应式系统、组合式 API 与组件通信，理解声明式 UI 的核心思想。",
    content: `# Vue 3 基础

## 响应式原理
Vue 3 使用 Proxy 对数据进行劫持，当数据变化时自动更新依赖它的视图。相比 Vue 2 的 \`Object.defineProperty\`，Proxy 能监听数组下标与新增属性。

## 组合式 API
\`\`\`vue
<script setup>
import { ref, computed } from "vue";
const count = ref(0);
const doubled = computed(() => count.value * 2);
</script>
<template>
  <button @click="count++">{{ count }} → {{ doubled }}</button>
</template>
\`\`\`

\`ref\` 定义响应式数据，\`computed\` 定义计算属性，\`watch\` 监听变化。组合式 API 让相关逻辑聚合在一起，便于复用与测试。

## 组件通信
父传子用 props，子传父用 emit，跨层级用 provide/inject 或状态管理库 Pinia。

## ref 与 reactive 的选择

\`\`\`vue
<script setup>
import { ref, reactive } from "vue";
const count = ref(0);           // 基本类型用 ref，通过 .value 访问
const user = reactive({ name: "学生" }); // 对象用 reactive，直接访问属性
</script>
\`\`\`

\`ref\` 适合基本类型与需要整体替换的对象，\`reactive\` 适合结构固定的对象。用 \`ref\` 包裹对象时，模板中会自动解包，无需写 \`.value\`。

## 生命周期钩子

| 阶段 | 钩子 | 典型用途 |
| --- | --- | --- |
| 挂载 | \`onMounted\` | 请求数据、绑定事件 |
| 更新 | \`onUpdated\` | 响应 DOM 变化 |
| 卸载 | \`onUnmounted\` | 清理定时器、解绑事件 |

## 状态管理 Pinia

跨组件共享状态时用 Pinia，它替代了 Vuex，API 更简洁：

\`\`\`js
import { defineStore } from "pinia";
export const useCountStore = defineStore("count", {
  state: () => ({ value: 0 }),
  actions: { increment() { this.value++; } },
});
\`\`\`

## 易错点辨析

| 常见误解 | 正确理解 |
| --- | --- |
| \`reactive\` 能解构 | 解构会丢失响应式，需用 \`toRefs\` |
| \`ref\` 在模板中要写 \`.value\` | 模板自动解包，脚本中才需要 \`.value\` |
| Vue 3 不能写 Options API | Vue 3 兼容 Options API，组合式 API 只是更灵活 |

## 小结

Vue 3 的核心是响应式系统：数据变化驱动视图更新。组合式 API 把相关逻辑聚合，配合 Pinia 与生命周期钩子，能构建出清晰可维护的应用。

## 思考题

1. 为什么直接解构 \`reactive\` 对象会丢失响应式？\`toRefs\` 如何解决？
2. 什么情况下应该用 \`watch\` 而不是 \`computed\`？`,
  },
  {
    title: "React 与框架选型：组件、状态与 Hooks",
    slug: "react-basics",
    category: "课程笔记",
    tags: ["React", "前端框架"],
    excerpt: "理解 React 的组件化思想、JSX 语法与 Hooks，并学会在框架之间做理性选型。",
    content: `# React 与框架选型

## 组件与 JSX
React 把 UI 拆分为组件，组件是接收输入（props）并返回 UI 的函数。JSX 是 JavaScript 的语法扩展，允许在 JS 中书写类似 HTML 的结构。

## Hooks
\`\`\`jsx
import { useState, useEffect } from "react";
function Counter() {
  const [count, setCount] = useState(0);
  useEffect(() => { document.title = \`点击 \${count} 次\`; }, [count]);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
\`\`\`

\`useState\` 管理状态，\`useEffect\` 处理副作用，\`useMemo\`/\`useCallback\` 优化性能。

## 框架选型
- **Vue 3**：上手平缓、模板直观、中文生态好。
- **React**：生态庞大、灵活度高、函数式风格鲜明。
- **Svelte/Astro**：编译时优化，运行时开销小。

选型要结合团队熟悉度、项目规模与性能需求，而不是盲目追随流行。

## JSX 语法要点

- 类名用 \`className\` 而非 \`class\`。
- 表达式用单花括号 \`{value}\` 嵌入。
- 事件名用驼峰 \`onClick\`。
- 标签必须闭合，组件名首字母大写。

\`\`\`jsx
function Greeting({ name }) {
  return <div className="greeting">你好，{name}！</div>;
}
\`\`\`

## Hooks 使用规则

两条铁律：**只在组件顶层调用 Hooks**，**不要在条件/循环/嵌套函数中调用**。React 依靠调用顺序关联 Hook 状态，打乱顺序会导致状态错位。

\`\`\`jsx
function Bad({ show }) {
  if (show) useState(0); // 错误：条件中调用 Hook
  return null;
}
\`\`\`

## 状态管理思路

| 场景 | 方案 |
| --- | --- |
| 组件内部状态 | \`useState\` |
| 跨组件共享 | Context / Zustand / Redux |
| 服务端数据 | TanStack Query / SWR |
| URL 驱动状态 | 查询参数（本站搜索与筛选即用此方案） |

## 性能优化

\`React.memo\` 跳过不必要的重渲染，\`useMemo\` 缓存计算结果，\`useCallback\` 缓存函数引用。但优化有成本，应先测量再优化。

## 小结

React 用组件与单向数据流构建 UI，Hooks 让函数组件拥有状态与副作用能力。框架选型没有绝对答案，要结合团队、规模与性能需求。

## 思考题

1. 为什么不能在条件语句中调用 Hook？
2. \`useEffect\` 的依赖数组为空与不写有什么区别？`,
  },
  {
    title: "元框架与渲染策略：SSR、SSG、ISR 与 CSR",
    slug: "meta-frameworks",
    category: "课程笔记",
    tags: ["Next.js", "渲染策略"],
    excerpt: "比较四种主流渲染策略的优劣，理解 Next.js App Router 中服务端组件与客户端组件的分工。",
    content: `# 元框架与渲染策略

## 四种渲染策略
| 策略 | 生成时机 | 优点 | 适用 |
| --- | --- | --- | --- |
| CSR 客户端渲染 | 浏览器运行时 | 交互灵活 | 后台系统 |
| SSG 静态生成 | 构建时 | 速度最快、利于 SEO | 文档、博客 |
| SSR 服务端渲染 | 每次请求 | 内容实时、利于 SEO | 新闻、电商 |
| ISR 增量静态再生成 | 构建后周期性更新 | 兼顾静态与新鲜 | 内容站 |

## Next.js App Router
App Router 默认使用 **服务端组件（RSC）**：组件在服务端执行，可以直接查询数据库，查询结果不会进入前端包。需要交互时用 \`"use client"\` 标记客户端组件边界。

## 数据写入：Server Actions
Server Actions 允许在表单中直接调用服务端函数，无需手写 API 路由。写操作后用 \`revalidatePath()\` 使缓存失效，页面重新渲染。

本项目正是这一范式的实践：服务端组件直读 Prisma，写操作经 Server Actions。

## 渲染策略决策树

- 内容几乎不变、追求极致速度 → **SSG**（文档、博客）
- 内容频繁变化、需要 SEO → **SSR**（新闻、商品详情）
- 静态为主、定期更新 → **ISR**（本站文章可平滑升级到此模式）
- 强交互、不在乎首屏 SEO → **CSR**（后台管理系统）

## 服务端组件 vs 客户端组件

\`\`\`tsx
// 服务端组件（默认）：可直接查数据库，代码不进前端包
async function PostList() {
  const posts = await prisma.post.findMany();
  return <ul>{posts.map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}

// 客户端组件：需要交互、事件、浏览器 API
"use client";
function SearchBox() {
  const [q, setQ] = useState("");
  return <input value={q} onChange={e => setQ(e.target.value)} />;
}
\`\`\`

关键原则：**默认服务端，按需客户端**。服务端组件减少前端 JavaScript 体积，客户端组件承载交互边界。

## 缓存与 revalidatePath

写操作后调用 \`revalidatePath("/")\` 让缓存失效，Next.js 会重新获取数据并渲染页面，用户无需手动刷新即可看到最新内容。

## 易错点辨析

| 常见误解 | 正确理解 |
| --- | --- |
| Next.js 只有 SSR | 它支持 SSR/SSG/ISR/CSR 及 RSC，可按页面选择 |
| 服务端组件不能用状态 | 它无交互状态，需交互时划出客户端组件边界 |
| revalidate 会重启服务 | 它只是让指定路径的缓存失效并重渲染 |

## 小结

元框架把路由、渲染、数据获取整合为一致的开发体验。理解服务端/客户端组件边界，是写好 Next.js 应用的关键。

## 思考题

1. 为什么服务端组件里可以直接查数据库，而客户端组件不行？
2. 一个既有服务端数据又有按钮交互的页面，应如何划分组件边界？`,
  },
  {
    title: "工具链、数据库与 Prisma：类型安全的数据访问",
    slug: "prisma-database",
    category: "课程笔记",
    tags: ["Prisma", "数据库"],
    excerpt: "掌握 Prisma 的 schema 建模、迁移与 CRUD API，理解 ORM 如何提升数据访问的效率与安全。",
    content: `# 工具链、数据库与 Prisma

## ORM 的价值
手写 SQL 容易拼接错误、类型混乱。ORM（对象关系映射）让开发者用对象方式操作数据库，Prisma 还能根据 schema 生成类型安全的客户端。

## Prisma 工作流
1. 在 \`schema.prisma\` 中定义数据源与模型。
2. \`npx prisma migrate dev --name init\` 生成迁移并建表。
3. \`npx prisma generate\` 生成类型化客户端。
4. 在代码中调用 \`prisma.post.findMany()\` 等方法。

## 关系建模
- 一对多：文章属于一个分类，分类下有多篇文章。
- 多对多：文章可以有多个标签，标签也可以属于多篇文章（Prisma 隐式关系表）。

## SQLite 的优势
SQLite 是嵌入式数据库，零配置、单文件存储，非常适合课程作业与本地开发演示。生产环境可平滑切换到 MySQL/PostgreSQL。

## 定义模型的完整示例

\`\`\`prisma
model Post {
  id       Int      @id @default(autoincrement())
  title    String
  status   String   @default("draft")
  authorId Int
  author   User     @relation(fields: [authorId], references: [id])
  tags     Tag[]
}
\`\`\`

字段修饰符号：\`@id\` 主键，\`@default\` 默认值，\`@unique\` 唯一约束，\`@relation\` 定义关系。

## 常用 CRUD API

\`\`\`js
// 查：支持过滤、排序、分页、关联加载
await prisma.post.findMany({
  where: { status: "published" },
  orderBy: { publishedAt: "desc" },
  skip: 0, take: 6,
  include: { tags: true },
});
// 增 / 改 / 删
await prisma.post.create({ data: { title: "新文章" } });
await prisma.post.update({ where: { id: 1 }, data: { status: "published" } });
await prisma.post.delete({ where: { id: 1 } });
\`\`\`

## 关系查询

\`\`\`js
// 查询某分类下的所有文章（一对多）
await prisma.category.findUnique({
  where: { slug: "notes" },
  include: { posts: true },
});
// 查询包含某标签的文章（多对多）
await prisma.post.findMany({
  where: { tags: { some: { name: "Git" } } },
});
\`\`\`

## 迁移工作流要点

1. 修改 \`schema.prisma\` 后运行 \`prisma migrate dev --name 说明\`。
2. 生成的 SQL 迁移文件要纳入版本控制。
3. 部署环境用 \`prisma migrate deploy\` 应用迁移，不生成新文件。

## 易错点辨析

| 常见误解 | 正确理解 |
| --- | --- |
| 改 schema 后数据库自动更新 | 必须生成并应用迁移 |
| include 与 select 作用相同 | include 带出全部标量字段+指定关系，select 只选指定字段 |
| SQLite 不能用于生产 | 适合课程与本地演示，生产可切 MySQL/PostgreSQL |

## 小结

Prisma 把数据库操作变成类型安全的 JavaScript 调用，schema 即文档，迁移即历史。本站用一份 schema 管理五张表，覆盖一对多与多对多关系。

## 思考题

1. \`include\` 和 \`select\` 能否同时使用？会有什么效果？
2. 为什么部署时用 \`migrate deploy\` 而不是 \`migrate dev\`？`,
  },
  {
    title: "全栈实战与 Java 后端对照：完整闭环的构建",
    slug: "fullstack-practice",
    category: "作业展示",
    tags: ["全栈", "Server Actions"],
    excerpt: "以本课程展示站为例，走通从数据建模、服务端渲染到表单提交的完整全栈闭环。",
    content: `# 全栈实战：一个完整闭环

## 本站的实现路径
1. **建模**：用 Prisma 定义 User、Post、Category、Tag、Comment 五个模型。
2. **读**：首页服务端组件直接调用 \`prisma.post.findMany()\`，按条件筛选、分页。
3. **写**：后台表单通过 Server Actions 调用 \`prisma.post.create()\` 等方法，成功后 \`revalidatePath()\` 刷新。
4. **认证**：密码验证通过后写入 HttpOnly Cookie，后台页面在服务端校验会话。
5. **展示**：Tailwind CSS 完成响应式布局，react-markdown 渲染文章正文。

## 与 Java 后端对照
Java 生态常用 Spring Boot + MyBatis/JPA，通过 Controller 接收请求、Service 处理业务、Repository 访问数据库。Next.js 的全栈模式把 Controller 与部分 Service 收敛到 Server Actions，用 TypeScript 统一前后端类型。

两者本质相同：**接收输入 → 校验 → 持久化 → 返回视图**，只是工程组织方式不同。理解这一点，就能在不同技术栈之间迁移。

## Server Action 完整示例

\`\`\`ts
"use server";
export async function createPost(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  if (!title) throw new Error("标题不能为空");
  await prisma.post.create({ data: { title, /* ... */ } });
  revalidatePath("/admin/posts");
  redirect("/admin/posts");
}
\`\`\`

表单直接 \`action={createPost}\`，无需手写 API 路由与 fetch 调用。Next.js 在服务端完成序列化、校验与执行。

## 认证流程拆解

1. 用户输入密码，表单提交到 \`login\` Server Action。
2. 服务端用 \`timingSafeEqual\` 定长比对环境变量密码。
3. 通过后用密码派生 HMAC 令牌写入 HttpOnly Cookie。
4. 后台布局在每个请求中校验 Cookie 令牌，未登录重定向到登录页。

## 与 Java 后端逐项对照

| 关注点 | Spring Boot | Next.js 全栈 |
| --- | --- | --- |
| 请求入口 | Controller | Server Action / Route Handler |
| 业务逻辑 | Service | Server Action 内或 lib 模块 |
| 数据访问 | Repository (JPA) | Prisma Client |
| 模板渲染 | Thymeleaf / JSP | React 服务端组件 |
| 配置管理 | application.yml | 环境变量 + .env |

两者本质相同：接收输入、校验、持久化、返回视图。差异只在工程组织方式。

## 部署踩坑记录

- 沙箱环境不展开 shell 变量 \`$PORT\`，改用 Node 脚本读取 \`process.env.PORT\`。
- 部署器不上传 \`.next\` 构建产物，\`next start\` 无法直接运行，改用 \`next dev\` 按需编译。
- 空库首次启动需自动建表并填充种子，用幂等脚本实现，避免覆盖已有评论。

## 小结

全栈闭环的核心是数据从表单流入数据库、再从数据库流向页面。Server Actions 把这条链路收敛到一处，让类型与逻辑保持统一。

## 思考题

1. 为什么 Server Action 要比对密码时用 \`timingSafeEqual\` 而不是普通字符串比较？
2. 如果部署环境不能写数据库文件，你会如何调整这个项目？`,
  },
  {
    title: "移动互联网与 WebView：H5 与原生桥接",
    slug: "webview-mobile",
    category: "项目记录",
    tags: ["WebView", "移动端"],
    excerpt: "了解 WebView 的工作原理、H5 与原生通信的桥接机制，以及跨端方案的基本思路。",
    content: `# 移动互联网与 WebView

## WebView 是什么
WebView 是原生应用中嵌入的浏览器内核组件，让 App 内可以直接展示网页。它兼有 Web 的灵活迭代与原生应用的分发能力。

## 桥接机制
H5 与原生通过 JS Bridge 通信：
- **JS 调原生**：通过约定好的全局对象或 URL Scheme 发送消息。
- **原生调 JS**：WebView 执行 \`evaluateJavascript\` 调用页面中的回调函数。

## 跨端方案
 uni-app、Taro、Flutter、React Native 等方案试图用一套代码覆盖多端。它们的取舍在于：复用程度越高，对原生能力的直接控制越弱。

## 实践要点
移动端页面要注意视口设置、触摸事件、图片尺寸与性能优化，避免桌面端思维直接搬移。

## WebView 的工作流程

1. 原生创建一个 WebView 组件并加载 URL。
2. WebView 内核（iOS 为 WKWebView，Android 为 Chromium）渲染 H5 页面。
3. H5 通过 JS Bridge 调用原生能力（相机、定位、分享等）。
4. 原生通过 \`evaluateJavascript\` 把结果回调给 H5。

## JS Bridge 简易实现

\`\`\`js
// H5 侧：注册回调并调用原生
window.callNative = (method, params, callback) => {
  const id = registerCallback(callback);
  location.href = \`jsbridge://\${method}?id=\${id}&params=\${encodeURIComponent(params)}\`;
};
// 原生拦截 URL Scheme，处理后调用 window.onBridgeResult(id, result)
\`\`\`

## 跨端方案对比

| 方案 | 原理 | 优势 | 取舍 |
| --- | --- | --- | --- |
| WebView 混合 | H5 跑在原生壳内 | 迭代快、一套代码多端 | 性能与原生能力受限 |
| React Native | JS 驱动原生组件 | 接近原生体验 | 需处理平台差异 |
| Flutter | 自绘引擎 | 高性能、UI 一致 | 生态与包体积 |
| 小程序 | 平台封闭运行时 | 即用即走、流量红利 | 受平台规则约束 |

## 移动端实践要点

- 视口设置：\`<meta name="viewport" content="width=device-width, initial-scale=1">\`
- 触摸事件：用 \`touchstart/touchmove\` 而非仅依赖鼠标事件。
- 图片适配：使用响应式图片与 WebP 格式，控制体积。
- 性能：减少重排重绘，长列表用虚拟滚动。

## 小结

WebView 让 Web 技术进入原生应用，桥接机制是 H5 与原生协作的关键。跨端方案没有银弹，取舍取决于性能要求、迭代速度与团队技能。

## 思考题

1. 为什么 JS Bridge 常通过拦截 URL Scheme 实现？还有其他通信方式吗？
2. 一个纯 H5 页面要嵌入 App，需要考虑哪些安全与体验问题？`,
  },
];

async function main() {
  // 清空旧数据（按外键依赖顺序删除），保证可重复执行
  await prisma.comment.deleteMany();
  await prisma.post.deleteMany();
  await prisma.category.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.user.deleteMany();

  await prisma.user.create({ data: { username: "admin" } });

  // 分类
  const categoryNames = ["课程笔记", "作业展示", "项目记录"];
  const categories = {};
  for (const name of categoryNames) {
    categories[name] = await prisma.category.create({
      data: { name, slug: name === "课程笔记" ? "notes" : name === "作业展示" ? "assignments" : "projects" },
    });
  }

  // 所有标签去重
  const tagNames = [...new Set(lessons.flatMap((l) => l.tags))];
  const tags = {};
  for (const name of tagNames) {
    tags[name] = await prisma.tag.create({ data: { name } });
  }

  // 文章
  for (const [index, lesson] of lessons.entries()) {
    await prisma.post.create({
      data: {
        title: lesson.title,
        slug: lesson.slug,
        excerpt: lesson.excerpt,
        content: lesson.content,
        status: "published",
        views: 30 + ((index * 37) % 220),
        publishedAt: new Date(Date.UTC(2026, 10, 1 + index * 2, 8, 0, 0)),
        categoryId: categories[lesson.category].id,
        tags: { connect: lesson.tags.map((t) => ({ id: tags[t].id })) },
      },
    });
  }

  // 示例评论（直接显示）
  const posts = await prisma.post.findMany({ orderBy: { id: "asc" }, take: 3 });
  const sampleComments = [
    { postId: posts[0]?.id, author: "同学A", content: "写得很清楚，一次请求的过程终于理顺了！" },
    { postId: posts[1]?.id, author: "同学B", content: "TCP 和 UDP 的对比表格很实用，收藏了。" },
    { postId: posts[2]?.id, author: "同学C", content: "Git 三区域讲得很明白，提交历史纳入评分这点很关键。" },
  ].filter((c) => c.postId);
  for (const c of sampleComments) {
    await prisma.comment.create({ data: c });
  }

  console.log(`Seed 完成：${lessons.length} 篇文章、${categoryNames.length} 个分类、${tagNames.length} 个标签、${sampleComments.length} 条评论`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
