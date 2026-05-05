import type { Metadata } from "next";
import Link from "next/link";
import { AdBanner } from "@/components/AdBanner";

export const metadata: Metadata = {
  title: "TypeScript 类型体操进阶：条件类型与模板字面量",
  description: "掌握 TypeScript 高级类型系统，包括条件类型、infer 关键字、模板字面量类型等进阶技巧。",
};

export default function Post() {
  return (
    <article className="container-main py-12 max-w-3xl mx-auto">
      <Link href="/blog" className="text-sm text-primary-600 hover:underline mb-4 inline-block">← 返回博客</Link>
      <h1 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-6 leading-tight">
        TypeScript 类型体操进阶：条件类型与模板字面量
      </h1>
      <div className="flex gap-4 text-sm text-gray-400 mb-8">
        <time>2026-04-15</time><span>TypeScript</span><span>阅读约 6 分钟</span>
      </div>
      <div className="prose prose-gray max-w-none space-y-6">
        <p className="text-lg text-gray-600 leading-relaxed">
          TypeScript 的类型系统是图灵完备的，这意味着你可以在类型层面做编程。
          掌握这些高级技巧可以让你写出更安全、更优雅的代码。
        </p>
        <h2 className="text-2xl font-bold mt-10 mb-4">条件类型（Conditional Types）</h2>
        <p>条件类型是类型编程的基础，语法类似三元表达式：</p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`type IsString<T> = T extends string ? true : false;

type A = IsString<"hello">;  // true
type B = IsString<42>;        // false

// 实用示例：提取 Promise 内部类型
type Awaited<T> = T extends Promise<infer U> ? U : T;
type Result = Awaited<Promise<string>>; // string`}
        </pre>

        <h2 className="text-2xl font-bold mt-10 mb-4">infer 关键字</h2>
        <p>infer 用于在条件类型中推断出某个位置的类型：</p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`// 提取数组元素类型
type ElementType<T> = T extends (infer U)[] ? U : never;
type E = ElementType<string[]>; // string

// 提取函数返回类型
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never;
type R = MyReturnType<() => number>; // number

// 提取函数第一个参数类型
type FirstArg<T> = T extends (first: infer F, ...rest: any[]) => any ? F : never;`}
        </pre>
        <h2 className="text-2xl font-bold mt-10 mb-4">模板字面量类型</h2>
        <p>TypeScript 4.1 引入的模板字面量类型，可以在类型层面拼接字符串：</p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`type EventName<T extends string> = \`on\${Capitalize<T>}\`;
type ClickEvent = EventName<"click">; // "onClick"

// 联合类型的笛卡尔积
type Lang = "zh" | "en";
type Key = "title" | "desc";
type I18nKey = \`\${Lang}.\${Key}\`; // "zh.title" | "zh.desc" | "en.title" | "en.desc"`}
        </pre>
        <AdBanner slot="blog-middle-4" />
        <h2 className="text-2xl font-bold mt-10 mb-4">实用类型工具</h2>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`// 深度 Partial
type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

// 提取非空值
type NonNullable<T> = T extends null | undefined ? never : T;

// 函数参数提取
type Parameters<T> = T extends (...args: infer P) => any ? P : never;`}
        </pre>
        <h2 className="text-2xl font-bold mt-10 mb-4">总结</h2>
        <p>高级类型编程能让你的 TypeScript 代码更加类型安全，但要注意可读性——复杂的类型体操应该有清晰的文档说明。</p>
        <AdBanner slot="blog-bottom-4" />
      </div>
    </article>
  );
}
