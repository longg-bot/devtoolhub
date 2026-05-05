import type { Metadata } from "next";
import Link from "next/link";
import { AdBanner } from "@/components/AdBanner";

export const metadata: Metadata = {
  title: "Web 安全攻防：XSS、CSRF、SQL 注入防护实战",
  description: "前端开发者必须了解的常见 Web 攻击方式及其防御策略，构建更安全的应用。",
};

export default function Post() {
  return (
    <article className="container-main py-12 max-w-3xl mx-auto">
      <Link href="/blog" className="text-sm text-primary-600 hover:underline mb-4 inline-block">
        ← 返回博客
      </Link>
      <h1 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-6 leading-tight">
        Web 安全攻防：XSS、CSRF、SQL 注入防护实战
      </h1>
      <div className="flex gap-4 text-sm text-gray-400 mb-8">
        <time>2026-02-28</time>
        <span>Security</span>
        <span>阅读约 8 分钟</span>
      </div>

      <div className="prose prose-gray max-w-none space-y-6">
        <p className="text-lg text-gray-600 leading-relaxed">
          Web 安全是每个开发者都必须重视的话题。本文将从实战角度，介绍最常见的三种 Web 攻击
          方式及其防护措施，帮助你构建更安全的应用。
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">XSS（跨站脚本攻击）</h2>
        <p>
          XSS 攻击发生在攻击者能够向网页中注入恶意脚本时。分为三种类型：存储型、反射型和 DOM 型。
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-3">存储型 XSS</h3>
        <p>恶意脚本被持久化存储到数据库中，当其他用户访问时被加载执行。</p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`// 危险：直接将用户输入渲染为 HTML
<div dangerouslySetInnerHTML={{ __html: userComment }} />

// 安全做法：使用 DOMPurify 消毒
import DOMPurify from "dompurify";

function SafeComment({ content }: { content: string }) {
  const clean = DOMPurify.sanitize(content);
  return <div dangerouslySetInnerHTML={{ __html: clean }} />;
}`}
        </pre>

        <h3 className="text-xl font-semibold mt-6 mb-3">React 中的 XSS 防护</h3>
        <p>
          React 默认会转义 JSX 中的所有字符串，这提供了基础的 XSS 防护。
          但 dangerouslySetInnerHTML、a 标签的 href 属性（javascript: URL）、
          以及服务端渲染时需要特别注意。
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">CSRF（跨站请求伪造）</h2>
        <p>
          CSRF 攻击利用用户已登录的身份，诱导用户点击链接或访问页面，
          在用户不知情的情况下发送恶意请求。
        </p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`// Next.js Server Action 中的 CSRF 保护
// Next.js 自动验证同源请求和 Referer/Origin 头

// 额外的自定义 CSRF Token
import { cookies } from "next/headers";
import { randomBytes } from "crypto";

export async function getCsrfToken() {
  const token = randomBytes(32).toString("hex");
  cookies().set("csrf-token", token, {
    httpOnly: true,
    sameSite: "strict",
    secure: true,
  });
  return token;
}`}
        </pre>

        <AdBanner slot="blog-middle-3" />

        <h2 className="text-2xl font-bold mt-10 mb-4">SQL 注入防护</h2>
        <p>
          在使用 ORM 时，SQL 注入的风险大大降低，但仍需注意原生查询：
        </p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`// 危险：字符串拼接
await db.\$queryRawUnsafe(\`SELECT * FROM users WHERE id = \${userId}\`);

// 安全：参数化查询
await db.\$queryRaw\`SELECT * FROM users WHERE id = \${userId}\`;

// 更安全：使用 ORM 方法
await db.user.findUnique({ where: { id: userId } });`}
        </pre>

        <h2 className="text-2xl font-bold mt-10 mb-4">其他安全实践</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>CSP (Content Security Policy)</strong> — 限制页面可加载的资源来源</li>
          <li><strong>HTTPS</strong> — 全程加密传输，防止中间人攻击</li>
          <li><strong>HttpOnly Cookie</strong> — 防止 JS 读取敏感 Cookie</li>
          <li><strong>SameSite Cookie</strong> — 防止跨站请求携带 Cookie</li>
          <li><strong>CORS</strong> — 正确配置跨域资源共享策略</li>
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4">总结</h2>
        <p>
          安全不是一个功能，而是一个持续的过程。记住核心原则：
          永远不信任用户输入，使用经过验证的库和框架保护你的应用，
          保持依赖的更新，定期进行安全审计。
        </p>

        <AdBanner slot="blog-bottom-3" />
      </div>
    </article>
  );
}
