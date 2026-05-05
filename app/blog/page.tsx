import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "技术博客 — 前端开发 & 编程教程",
  description: "高质量编程教程与技术文章：React、Next.js、TypeScript、Tailwind CSS、Node.js 等前沿技术分享。",
};

interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
}

const posts: Post[] = [
  {
    slug: "nextjs-server-actions-guide",
    title: "Next.js Server Actions 完全指南：从入门到实战",
    excerpt: "深入理解 Server Actions 的工作原理、最佳实践和常见陷阱，从基础概念到生产级应用。",
    date: "2026-04-20",
    category: "Next.js",
  },
  {
    slug: "typescript-type-level-programming",
    title: "TypeScript 类型体操进阶：条件类型与模板字面量",
    excerpt: "掌握 TypeScript 高级类型系统，包括条件类型、infer 关键字、模板字面量类型等进阶技巧。",
    date: "2026-04-15",
    category: "TypeScript",
  },
  {
    slug: "react-performance-optimization",
    title: "React 性能优化实战：Memo、虚拟列表与代码分割",
    excerpt: "从实际项目出发，系统讲解 React 渲染优化的核心技巧，包括 memo、useMemo、虚拟列表和懒加载。",
    date: "2026-04-10",
    category: "React",
  },
  {
    slug: "tailwind-css-best-practices",
    title: "Tailwind CSS 最佳实践：组件化与可维护性",
    excerpt: "如何在大项目中保持 Tailwind CSS 代码整洁可维护，避免 className 地狱的几个实用技巧。",
    date: "2026-04-05",
    category: "CSS",
  },
  {
    slug: "nodejs-backend-architecture",
    title: "Node.js 后端架构设计：分层模式与依赖注入",
    excerpt: "构建可测试、可维护的 Node.js 后端，从路由到数据访问层的分层架构详解。",
    date: "2026-03-28",
    category: "Node.js",
  },
  {
    slug: "git-workflow-team-collaboration",
    title: "Git 团队协作工作流：从 Git Flow 到 Trunk-Based",
    excerpt: "对比主流 Git 分支策略，分析各自适用场景，帮助团队选择最合适的协作模式。",
    date: "2026-03-22",
    category: "DevOps",
  },
  {
    slug: "api-design-rest-graphql",
    title: "API 设计哲学：RESTful vs GraphQL 如何选择",
    excerpt: "深入分析 REST 和 GraphQL 各自的设计理念、优劣势和适用场景，做出正确技术选型。",
    date: "2026-03-18",
    category: "Architecture",
  },
  {
    slug: "docker-compose-development",
    title: "Docker Compose 本地开发环境搭建完全攻略",
    excerpt: "使用 Docker Compose 一键搭建包含数据库、缓存、消息队列的完整本地开发环境。",
    date: "2026-03-10",
    category: "DevOps",
  },
  {
    slug: "prisma-orm-best-practices",
    title: "Prisma ORM 最佳实践：Schema 设计与查询优化",
    excerpt: "从 Schema 设计到复杂查询，全面掌握 Prisma ORM 的高效使用方式。",
    date: "2026-03-05",
    category: "Database",
  },
  {
    slug: "web-security-common-attacks",
    title: "Web 安全攻防：XSS、CSRF、SQL 注入防护实战",
    excerpt: "前端开发者必须了解的常见 Web 攻击方式及其防御策略，构建更安全的应用。",
    date: "2026-02-28",
    category: "Security",
  },
];

const categories = Array.from(new Set(posts.map((p) => p.category)));

export default function BlogPage() {
  return (
    <div className="container-main py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold mb-4">📝 技术博客</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          分享前端开发、后端架构、DevOps 等领域的技术文章与最佳实践。
        </p>
      </div>

      <div className="flex gap-2 mb-8 flex-wrap justify-center">
        <span className="px-3 py-1 bg-primary-600 text-white rounded-full text-sm">全部</span>
        {categories.map((c) => (
          <span
            key={c}
            className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
          >
            {c}
          </span>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <Link
            key={p.slug}
            href={`/blog/${p.slug}`}
            className="group rounded-xl border bg-white p-6 hover:shadow-lg hover:border-primary-200 transition-all flex flex-col"
          >
            <span className="text-xs text-primary-600 font-medium mb-2">{p.category}</span>
            <h3 className="font-semibold text-lg mb-2 group-hover:text-primary-600 transition-colors leading-snug">
              {p.title}
            </h3>
            <p className="text-sm text-gray-500 flex-1">{p.excerpt}</p>
            <time className="text-xs text-gray-400 mt-4 block">{p.date}</time>
          </Link>
        ))}
      </div>
    </div>
  );
}
