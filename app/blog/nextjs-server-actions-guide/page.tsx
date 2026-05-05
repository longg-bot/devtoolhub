import type { Metadata } from "next";
import Link from "next/link";
import { AdBanner } from "@/components/AdBanner";

export const metadata: Metadata = {
  title: "Next.js Server Actions 完全指南：从入门到实战",
  description: "深入理解 Next.js Server Actions 的工作原理、最佳实践和常见陷阱，从基础概念到生产级应用。",
  alternates: { canonical: "https://devtoolhub.com/blog/nextjs-server-actions-guide" },
};

export default function Post() {
  return (
    <article className="container-main py-12 max-w-3xl mx-auto">
      <Link href="/blog" className="text-sm text-primary-600 hover:underline mb-4 inline-block">
        ← 返回博客
      </Link>
      <h1 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-6 leading-tight">
        Next.js Server Actions 完全指南：从入门到实战
      </h1>
      <div className="flex gap-4 text-sm text-gray-400 mb-8">
        <time>2026-04-20</time>
        <span>Next.js</span>
        <span>阅读约 8 分钟</span>
      </div>

      <div className="prose prose-gray max-w-none space-y-6">
        <p className="text-lg text-gray-600 leading-relaxed">
          Server Actions 是 Next.js 13.4 引入的一项重要特性，它允许你在 React 组件中直接调用服务端函数，
          无需手动创建 API 路由。本文将全面深入地介绍 Server Actions 的方方面面。
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">什么是 Server Actions？</h2>
        <p>
          Server Actions 是运行在服务端的异步函数，可以在 Server Components 和 Client Components 中直接调用。
          它们是 Next.js 对表单处理和数据变更的一种全新解决方案，灵感来源于 PHP 等传统服务端框架的开发体验。
        </p>
        <p>
          传统方式下，如果你需要在客户端提交表单并写入数据库，你需要：创建一个 API Route → 在客户端 fetch 调用 →
          处理请求 → 返回响应。而使用 Server Actions，你只需要定义一个函数，加上 &ldquo;use server&rdquo; 指令，就
          可以在组件中直接使用。
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">基本用法</h2>
        <p>创建一个 Server Action 非常简单，在函数体内添加 &ldquo;use server&rdquo; 指令即可：</p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`// app/actions.ts
"use server";

import { revalidatePath } from "next/cache";

export async function createPost(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;

  // 直接操作数据库
  await db.post.create({ data: { title, content } });

  // 重新验证缓存
  revalidatePath("/posts");
}`}
        </pre>

        <h2 className="text-2xl font-bold mt-10 mb-4">在表单中使用</h2>
        <p>Server Actions 最自然的用法就是配合表单的 action 属性：</p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`// app/new-post/page.tsx
import { createPost } from "@/app/actions";

export default function NewPostPage() {
  return (
    <form action={createPost}>
      <input name="title" required />
      <textarea name="content" required />
      <button type="submit">发布</button>
    </form>
  );
}`}
        </pre>
        <p>
          这种写法的一个巨大优势是：即使 JavaScript 尚未加载或加载失败，表单依然可以正常提交——因为
          表单的 action 是一个标准的 HTTP POST 请求。这就是渐进增强。
        </p>

        <AdBanner slot="blog-middle-1" />

        <h2 className="text-2xl font-bold mt-10 mb-4">useFormStatus 和 useFormState</h2>
        <p>
          Next.js 提供了两个重要的 Hook 来增强 Server Actions 的用户体验：
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>useFormStatus</strong> — 获取表单提交状态（pending、data、method、action），
            用于在提交过程中显示 loading 状态。
          </li>
          <li>
            <strong>useFormState</strong> — 管理表单的状态和错误信息，让 Server Action 可以返回
            结构化状态给客户端。
          </li>
        </ul>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`// components/submit-button.tsx
"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? "发布中..." : "发布"}
    </button>
  );
}`}
        </pre>

        <h2 className="text-2xl font-bold mt-10 mb-4">服务端数据验证</h2>
        <p>
          Server Actions 中应该始终进行服务端验证。推荐使用 Zod 这样的验证库：
        </p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`import { z } from "zod";

const PostSchema = z.object({
  title: z.string().min(1, "标题不能为空").max(200),
  content: z.string().min(10, "内容至少10个字符"),
});

export async function createPost(formData: FormData) {
  const parsed = PostSchema.safeParse({
    title: formData.get("title"),
    content: formData.get("content"),
  });

  if (!parsed.success) {
    return { error: parsed.error.flatten() };
  }

  await db.post.create({ data: parsed.data });
  revalidatePath("/posts");
  return { success: true };
}`}
        </pre>

        <h2 className="text-2xl font-bold mt-10 mb-4">安全注意事项</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Server Actions 默认是公开的端点，不要在其中暴露敏感逻辑</li>
          <li>始终在 Server Action 内部做身份验证和权限检查</li>
          <li>使用 CSRF 保护 — Next.js 默认提供同源请求保护</li>
          <li>避免在 Server Action 中返回敏感数据给客户端</li>
          <li>对输入进行严格的类型验证和清洗</li>
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4">总结</h2>
        <p>
          Server Actions 是 Next.js 提供的一种优雅的服务端数据变更方案。它简化了前端与服务端的交互模式，
          减少了样板代码量，同时保持了良好的安全性和渐进增强特性。在 Next.js 14+ 的项目中，
          Server Actions 已经成为处理表单和数据变更的推荐方式。
        </p>

        <AdBanner slot="blog-bottom-1" />
      </div>
    </article>
  );
}
