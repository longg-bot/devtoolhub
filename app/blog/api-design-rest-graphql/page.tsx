import type { Metadata } from "next";
import Link from "next/link";
import { AdBanner } from "@/components/AdBanner";

export const metadata: Metadata = {
  title: "API 设计哲学：RESTful vs GraphQL 如何选择",
  description: "深入分析 REST 和 GraphQL 各自的设计理念、优劣势和适用场景，做出正确技术选型。",
};

export default function Post() {
  return (
    <article className="container-main py-12 max-w-3xl mx-auto">
      <Link href="/blog" className="text-sm text-primary-600 hover:underline mb-4 inline-block">← 返回博客</Link>
      <h1 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-6 leading-tight">
        API 设计哲学：RESTful vs GraphQL 如何选择
      </h1>
      <div className="flex gap-4 text-sm text-gray-400 mb-8">
        <time>2026-03-18</time><span>Architecture</span><span>阅读约 6 分钟</span>
      </div>
      <div className="prose prose-gray max-w-none space-y-6">
        <p className="text-lg text-gray-600 leading-relaxed">
          REST 和 GraphQL 是当下最主流的两种 API 设计风格。选择哪个取决于你的项目特点，
          本文从多个维度帮你做出正确决策。
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">RESTful API</h2>
        <p>基于资源的架构，用 HTTP 方法（GET/POST/PUT/DELETE）操作资源：</p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`GET    /api/users          # 获取用户列表
GET    /api/users/123      # 获取单个用户
POST   /api/users          # 创建用户
PUT    /api/users/123      # 更新用户
DELETE /api/users/123      # 删除用户`}
        </pre>
        <p><strong>优点：</strong></p>
        <ul className="list-disc pl-6 space-y-1">
          <li>简单直观，利用 HTTP 标准缓存机制</li>
          <li>生态成熟，工具链完善（Swagger、Postman）</li>
          <li>无状态，易于水平扩展</li>
        </ul>
        <p><strong>缺点：</strong></p>
        <ul className="list-disc pl-6 space-y-1">
          <li>可能过度获取或欠获取数据</li>
          <li>多资源关联查询需要多次请求</li>
          <li>版本管理较复杂</li>
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4">GraphQL</h2>
        <p>查询语言驱动的 API，客户端精确指定需要的数据：</p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`query {
  user(id: "123") {
    name
    email
    posts(limit: 5) {
      title
      comments { count }
    }
  }
}`}
        </pre>
        <p><strong>优点：</strong></p>
        <ul className="list-disc pl-6 space-y-1">
          <li>精确获取数据，减少网络传输</li>
          <li>一次请求获取关联数据</li>
          <li>强类型 Schema，天然文档化</li>
        </ul>
        <p><strong>缺点：</strong></p>
        <ul className="list-disc pl-6 space-y-1">
          <li>学习曲线较高</li>
          <li>缓存和性能优化更复杂（N+1 问题）</li>
          <li>文件上传等场景需额外处理</li>
        </ul>
        <AdBanner slot="blog-middle-8" />
        <h2 className="text-2xl font-bold mt-10 mb-4">选择建议</h2>
        <p><strong>选 REST：</strong>简单的 CRUD 应用、需要 HTTP 缓存、对外的公共 API、微服务间通信。</p>
        <p><strong>选 GraphQL：</strong>复杂数据关系的应用、移动端需要节省流量、前端团队主导的 BFF 层、多端共用一个 API。</p>
        <AdBanner slot="blog-bottom-8" />
      </div>
    </article>
  );
}
