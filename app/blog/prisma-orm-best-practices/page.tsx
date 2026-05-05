import type { Metadata } from "next";
import Link from "next/link";
import { AdBanner } from "@/components/AdBanner";

export const metadata: Metadata = {
  title: "Prisma ORM 最佳实践：Schema 设计与查询优化",
  description: "从 Schema 设计到复杂查询，全面掌握 Prisma ORM 的高效使用方式。",
};

export default function Post() {
  return (
    <article className="container-main py-12 max-w-3xl mx-auto">
      <Link href="/blog" className="text-sm text-primary-600 hover:underline mb-4 inline-block">← 返回博客</Link>
      <h1 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-6 leading-tight">
        Prisma ORM 最佳实践：Schema 设计与查询优化
      </h1>
      <div className="flex gap-4 text-sm text-gray-400 mb-8">
        <time>2026-03-05</time><span>Database</span><span>阅读约 6 分钟</span>
      </div>
      <div className="prose prose-gray max-w-none space-y-6">
        <p className="text-lg text-gray-600 leading-relaxed">
          Prisma 是 Node.js 生态中最流行的 ORM 之一。掌握其 Schema 设计和查询优化的最佳实践，
          可以让你写出更高效、更可维护的数据库操作代码。
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Schema 设计原则</h2>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  role      Role     @default(USER)
  posts     Post[]
  comments  Comment[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([email])
  @@map("users")
}

model Post {
  id        String   @id @default(cuid())
  title     String
  content   String   @db.Text
  published Boolean  @default(false)
  author    User     @relation(fields: [authorId], references: [id])
  authorId  String
  comments  Comment[]
  createdAt DateTime @default(now())

  @@index([authorId])
  @@map("posts")
}`}
        </pre>

        <h2 className="text-2xl font-bold mt-10 mb-4">查询优化</h2>
        <p>使用 include 和 select 精确控制查询范围，避免 N+1 问题：</p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`// 一次查询获取文章及作者信息
const posts = await prisma.post.findMany({
  include: { author: { select: { name: true } } },
  where: { published: true },
  orderBy: { createdAt: "desc" },
  take: 20,
});

// 使用交互式事务保证数据一致性
const [user] = await prisma.$transaction([
  prisma.user.create({ data: input }),
  prisma.auditLog.create({
    data: { action: "CREATE_USER" }
  }),
]);`}
        </pre>

        <h2 className="text-2xl font-bold mt-10 mb-4">数据库迁移</h2>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`npx prisma migrate dev --name add-user-avatar  # 创建迁移
npx prisma migrate deploy                        # 生产环境执行迁移
npx prisma studio                                # 可视化浏览数据库`}
        </pre>
        <AdBanner slot="blog-middle-10" />
        <h2 className="text-2xl font-bold mt-10 mb-4">总结</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>合理使用 @@index 和 @@unique 约束优化查询性能</li>
          <li>用 select/include 精确控制查询字段，避免全表扫描</li>
          <li>使用 $transaction 保证数据一致性</li>
          <li>生产环境务必使用 migrate deploy 而非 dev</li>
        </ul>
        <AdBanner slot="blog-bottom-10" />
      </div>
    </article>
  );
}
