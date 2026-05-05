import type { Metadata } from "next";
import Link from "next/link";
import { AdBanner } from "@/components/AdBanner";

export const metadata: Metadata = {
  title: "Docker Compose 本地开发环境搭建完全攻略",
  description: "使用 Docker Compose 一键搭建包含数据库、缓存、消息队列的完整本地开发环境。",
};

export default function Post() {
  return (
    <article className="container-main py-12 max-w-3xl mx-auto">
      <Link href="/blog" className="text-sm text-primary-600 hover:underline mb-4 inline-block">← 返回博客</Link>
      <h1 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-6 leading-tight">
        Docker Compose 本地开发环境搭建完全攻略
      </h1>
      <div className="flex gap-4 text-sm text-gray-400 mb-8">
        <time>2026-03-10</time><span>DevOps</span><span>阅读约 5 分钟</span>
      </div>
      <div className="prose prose-gray max-w-none space-y-6">
        <p className="text-lg text-gray-600 leading-relaxed">
          告别手动安装数据库的日子。用 Docker Compose 一键搭建包含 PostgreSQL、Redis、RabbitMQ 的完整开发环境。
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">完整的 compose.yaml</h2>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`version: "3.8"
services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: myapp
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: secret
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

  rabbitmq:
    image: rabbitmq:3-management-alpine
    ports:
      - "5672:5672"
      - "15672:15672"

volumes:
  pgdata:`}
        </pre>
        <h2 className="text-2xl font-bold mt-10 mb-4">常用命令</h2>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`docker compose up -d          # 启动所有服务
docker compose down            # 停止所有服务
docker compose logs -f postgres  # 查看日志
docker compose exec postgres psql -U admin -d myapp  # 进入数据库`}
        </pre>
        <h2 className="text-2xl font-bold mt-10 mb-4">连接配置</h2>
        <p>应用中使用 localhost 连接各服务，端口映射已在 compose.yml 中配置：</p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`DATABASE_URL="postgresql://admin:secret@localhost:5432/myapp"
REDIS_URL="redis://localhost:6379"
RABBITMQ_URL="amqp://localhost:5672"`}
        </pre>
        <AdBanner slot="blog-middle-9" />
        <h2 className="text-2xl font-bold mt-10 mb-4">总结</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Docker Compose 让环境搭建从半小时缩短到 30 秒</li>
          <li>团队成员统一环境，避免"在我机器上是好的"</li>
          <li>配合环境变量切换开发和 CI 环境</li>
        </ul>
        <AdBanner slot="blog-bottom-9" />
      </div>
    </article>
  );
}
