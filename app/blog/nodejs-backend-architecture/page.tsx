import type { Metadata } from "next";
import Link from "next/link";
import { AdBanner } from "@/components/AdBanner";

export const metadata: Metadata = {
  title: "Node.js 后端架构设计：分层模式与依赖注入",
  description: "构建可测试、可维护的 Node.js 后端，从路由到数据访问层的分层架构详解。",
};

export default function Post() {
  return (
    <article className="container-main py-12 max-w-3xl mx-auto">
      <Link href="/blog" className="text-sm text-primary-600 hover:underline mb-4 inline-block">← 返回博客</Link>
      <h1 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-6 leading-tight">
        Node.js 后端架构设计：分层模式与依赖注入
      </h1>
      <div className="flex gap-4 text-sm text-gray-400 mb-8">
        <time>2026-03-28</time><span>Node.js</span><span>阅读约 6 分钟</span>
      </div>
      <div className="prose prose-gray max-w-none space-y-6">
        <p className="text-lg text-gray-600 leading-relaxed">
          大部分 Node.js 教程只教你写路由处理函数，但在真实项目中，你需要一个合理的分层架构
          来保证代码的可测试性和可维护性。
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">三层架构</h2>
        <p>经典的 Node.js 后端分层结构：</p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`src/
├── routes/        # 路由层：处理 HTTP 请求/响应
├── services/      # 服务层：业务逻辑
├── repositories/  # 数据层：数据库操作
├── middleware/     # 中间件：认证、验证、日志
├── utils/         # 工具函数
└── types/         # 类型定义`}
        </pre>

        <h2 className="text-2xl font-bold mt-10 mb-4">路由层：只做请求/响应转换</h2>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`// routes/user.routes.ts
router.post("/users", async (req, res) => {
  const result = await userService.createUser(req.body);
  if (result.error) return res.status(400).json(result);
  return res.status(201).json(result.data);
});`}
        </pre>

        <h2 className="text-2xl font-bold mt-10 mb-4">服务层：存放业务逻辑</h2>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`// services/user.service.ts
class UserService {
  constructor(private userRepo: UserRepository) {}

  async createUser(input: CreateUserInput) {
    const existing = await this.userRepo.findByEmail(input.email);
    if (existing) return { error: "邮箱已被注册" };
    const user = await this.userRepo.create(input);
    return { data: user };
  }
}`}
        </pre>

        <h2 className="text-2xl font-bold mt-10 mb-4">依赖注入</h2>
        <p>通过依赖注入解耦各层，方便单元测试时 mock 依赖：</p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`// 使用 tsyringe 或 inversify 实现 DI
import { container } from "tsyringe";

container.register("UserRepository", { useClass: PostgresUserRepo });
const userService = container.resolve(UserService);`}
        </pre>
        <AdBanner slot="blog-middle-6" />
        <h2 className="text-2xl font-bold mt-10 mb-4">总结</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>路由层只做 HTTP 转换，服务层放业务逻辑，数据层封装数据库操作</li>
          <li>依赖注入让代码更易测试</li>
          <li>每层职责单一，修改一层不影响其他层</li>
        </ul>
        <AdBanner slot="blog-bottom-6" />
      </div>
    </article>
  );
}
