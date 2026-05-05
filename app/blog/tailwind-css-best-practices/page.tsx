import type { Metadata } from "next";
import Link from "next/link";
import { AdBanner } from "@/components/AdBanner";

export const metadata: Metadata = {
  title: "Tailwind CSS 最佳实践：组件化与可维护性",
  description: "如何在大项目中保持 Tailwind CSS 代码整洁可维护，避免 className 地狱的几个实用技巧。",
};

export default function Post() {
  return (
    <article className="container-main py-12 max-w-3xl mx-auto">
      <Link href="/blog" className="text-sm text-primary-600 hover:underline mb-4 inline-block">← 返回博客</Link>
      <h1 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-6 leading-tight">
        Tailwind CSS 最佳实践：组件化与可维护性
      </h1>
      <div className="flex gap-4 text-sm text-gray-400 mb-8">
        <time>2026-04-05</time><span>CSS</span><span>阅读约 6 分钟</span>
      </div>
      <div className="prose prose-gray max-w-none space-y-6">
        <p className="text-lg text-gray-600 leading-relaxed">
          Tailwind CSS 极大地提高了 UI 开发效率，但在大型项目中如果不加约束，className 列表会膨胀到难以阅读。
          本文分享几个实战验证过的优化技巧。
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">提取组件，而非工具类</h2>
        <p>Tailwind 官方推荐的方式是封装组件，而不是创建 CSS 类：</p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`// 好：封装为 React 组件
function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      {children}
    </div>
  );
}

// 避免：创建自定义 CSS 类来"复用"样式
// .card { @apply rounded-xl border bg-white p-6 shadow-sm; }`}
        </pre>

        <h2 className="text-2xl font-bold mt-10 mb-4">cn() 工具函数管理 className 合并</h2>
        <p>处理条件样式时，使用 clsx 或 tailwind-merge 组合：</p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// 使用
<button className={cn(
  "px-4 py-2 rounded-lg font-medium",
  variant === "primary" && "bg-blue-600 text-white",
  variant === "ghost" && "bg-transparent text-gray-600",
  disabled && "opacity-50 pointer-events-none"
)}>`}
        </pre>

        <h2 className="text-2xl font-bold mt-10 mb-4">按关注点组织 className</h2>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`// 按布局 → 尺寸 → 外观 → 交互 顺序组织
<div className="
  flex items-center gap-4          // 布局
  w-full h-12 px-4                 // 尺寸
  rounded-lg border bg-white       // 外观
  hover:shadow-md transition-all   // 交互
">`}
        </pre>

        <h2 className="text-2xl font-bold mt-10 mb-4">深色模式策略</h2>
        <p>使用 dark: 前缀配合 class 策略，在 html 上切换 class：</p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`// tailwind.config.ts
module.exports = {
  darkMode: "class",
};

// 组件
<div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
  <h1>自适应深色模式</h1>
</div>`}
        </pre>
        <AdBanner slot="blog-middle-5" />
        <h2 className="text-2xl font-bold mt-10 mb-4">总结</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>组件化是解决 className 重复的根本办法</li>
          <li>使用 cn() 优雅处理条件样式</li>
          <li>统一 className 的书写顺序规范</li>
          <li>利用编辑器的 Tailwind 插件提高开发体验</li>
        </ul>
        <AdBanner slot="blog-bottom-5" />
      </div>
    </article>
  );
}
