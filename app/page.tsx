import Link from "next/link";
import { ArrowRight, Code2, FileJson, Regex, Type, Wand2 } from "lucide-react";
import { AdBanner } from "@/components/AdBanner";

const tools = [
  {
    href: "/tools/json",
    icon: FileJson,
    name: "JSON 格式化",
    desc: "JSON 美化、压缩、验证、转义，支持树形查看",
    color: "text-orange-500",
  },
  {
    href: "/tools/base64",
    icon: Code2,
    name: "Base64 编解码",
    desc: "在线 Base64 编码与解码，支持 Unicode 文本",
    color: "text-blue-500",
  },
  {
    href: "/tools/regex",
    icon: Regex,
    name: "正则表达式测试",
    desc: "可视化的正则匹配测试工具，支持多修饰符",
    color: "text-green-500",
  },
  {
    href: "/tools/formatter",
    icon: Wand2,
    name: "代码格式化",
    desc: "JS/TS/CSS/HTML 代码一键格式化与压缩",
    color: "text-purple-500",
  },
  {
    href: "/tools/diff",
    icon: Type,
    name: "文本差异对比",
    desc: "两段文本逐行对比，高亮显示差异",
    color: "text-red-500",
  },
];

const posts = [
  {
    slug: "nextjs-server-actions-guide",
    title: "Next.js Server Actions 完全指南：从入门到实战",
    excerpt: "深入理解 Server Actions 的工作原理、最佳实践和常见陷阱...",
    date: "2026-04-20",
  },
  {
    slug: "typescript-type-level-programming",
    title: "TypeScript 类型体操进阶：条件类型与模板字面量",
    excerpt: "掌握 TypeScript 高级类型系统，写出更安全的代码...",
    date: "2026-04-15",
  },
  {
    slug: "react-performance-optimization",
    title: "React 性能优化实战：useMemo、useCallback 与虚拟列表",
    excerpt: "从实际项目出发，讲解 React 渲染优化的核心技巧...",
    date: "2026-04-10",
  },
  {
    slug: "tailwind-css-best-practices",
    title: "Tailwind CSS 最佳实践：组件化与可维护性",
    excerpt: "如何在大项目中保持 Tailwind CSS 代码整洁可维护...",
    date: "2026-04-05",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-700 text-white">
        <div className="container-main py-20 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6">
            免费在线开发工具
            <br />
            <span className="text-primary-200">提升你的开发效率</span>
          </h1>
          <p className="text-lg text-primary-100 max-w-2xl mx-auto mb-8">
            JSON 格式化、Base64 编解码、正则测试等实用工具免费使用，
            配合高质量编程教程，助力每位开发者。
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/tools" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
              浏览全部工具
            </Link>
            <Link
              href="/blog"
              className="px-6 py-3 rounded-lg font-medium border-2 border-white/40 hover:bg-white/10 transition-colors"
            >
              阅读技术博客
            </Link>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="container-main py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">🔥 热门在线工具</h2>
          <p className="text-gray-500">精选实用开发工具，全部免费使用</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="group rounded-xl border bg-white p-6 hover:shadow-lg hover:border-primary-200 transition-all"
            >
              <t.icon className={`h-10 w-10 mb-4 ${t.color}`} />
              <h3 className="font-semibold text-lg mb-2 group-hover:text-primary-600 transition-colors">
                {t.name}
              </h3>
              <p className="text-sm text-gray-500">{t.desc}</p>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 text-primary-600 font-medium hover:underline"
          >
            查看全部工具 <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <AdBanner slot="home-middle" />

      {/* Blog */}
      <section className="container-main py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">📝 最新技术文章</h2>
          <p className="text-gray-500">前端开发、后端架构、DevOps 等干货分享</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group rounded-xl border bg-white p-6 hover:shadow-lg hover:border-primary-200 transition-all"
            >
              <time className="text-xs text-gray-400">{p.date}</time>
              <h3 className="font-semibold text-lg mt-1 mb-2 group-hover:text-primary-600 transition-colors">
                {p.title}
              </h3>
              <p className="text-sm text-gray-500">{p.excerpt}</p>
              <span className="inline-flex items-center gap-1 text-sm text-primary-600 mt-3">
                阅读全文 <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-primary-600 font-medium hover:underline"
          >
            查看更多文章 <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 text-white">
        <div className="container-main py-16 text-center">
          <h2 className="text-3xl font-bold mb-4">开始使用 DevToolHub</h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-8">
            所有工具完全免费，无需注册。将本站加入书签，随时使用。
          </p>
        </div>
      </section>
    </div>
  );
}
