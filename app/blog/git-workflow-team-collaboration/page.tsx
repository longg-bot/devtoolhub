import type { Metadata } from "next";
import Link from "next/link";
import { AdBanner } from "@/components/AdBanner";

export const metadata: Metadata = {
  title: "Git 团队协作工作流：从 Git Flow 到 Trunk-Based",
  description: "对比主流 Git 分支策略，分析各自适用场景，帮助团队选择最合适的协作模式。",
};

export default function Post() {
  return (
    <article className="container-main py-12 max-w-3xl mx-auto">
      <Link href="/blog" className="text-sm text-primary-600 hover:underline mb-4 inline-block">← 返回博客</Link>
      <h1 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-6 leading-tight">
        Git 团队协作工作流：从 Git Flow 到 Trunk-Based
      </h1>
      <div className="flex gap-4 text-sm text-gray-400 mb-8">
        <time>2026-03-22</time><span>DevOps</span><span>阅读约 5 分钟</span>
      </div>
      <div className="prose prose-gray max-w-none space-y-6">
        <p className="text-lg text-gray-600 leading-relaxed">
          选择合适的 Git 分支策略对团队效率影响巨大。本文对比三种主流工作流，分析各自的适用场景和优缺点。
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Git Flow</h2>
        <p>经典的分支模型，使用 main、develop、feature、release、hotfix 分支：</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>适用：</strong>有固定发布周期的项目（如移动应用、桌面软件）</li>
          <li><strong>优点：</strong>结构清晰，发布管理严格</li>
          <li><strong>缺点：</strong>分支多，合并复杂，CI/CD 不友好</li>
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4">GitHub Flow</h2>
        <p>简化的分支策略，只有 main + 短期 feature 分支：</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>从 main 拉 feature 分支 → 开发 → 提 PR → 合并回 main → 立即部署</li>
          <li><strong>适用：</strong>持续部署的 Web 应用、SaaS 团队</li>
          <li><strong>优点：</strong>简单，天然支持 CI/CD</li>
          <li><strong>缺点：</strong>需要完善的测试和监控覆盖</li>
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4">Trunk-Based Development</h2>
        <p>所有开发者直接向主干（trunk/main）提交小批量、高频的变更：</p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`# 核心实践
git pull --rebase  # 频繁同步主干
# 小步提交（每次变更 < 200 行）
# Feature Flag 控制未完成功能
# 完善的自动化测试和代码审查`}
        </pre>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>适用：</strong>大型团队、微服务架构</li>
          <li><strong>优点：</strong>减少合并冲突，加速 CI/CD</li>
          <li><strong>缺点：</strong>对团队纪律和工程能力要求高</li>
        </ul>
        <AdBanner slot="blog-middle-7" />
        <h2 className="text-2xl font-bold mt-10 mb-4">选型建议</h2>
        <p>团队 &lt; 10 人 + Web 应用 → GitHub Flow；移动应用/硬件 → Git Flow；大 DevOps 团队 → Trunk-Based。</p>
        <AdBanner slot="blog-bottom-7" />
      </div>
    </article>
  );
}
