import type { Metadata } from "next";
import Link from "next/link";
import { AdBanner } from "@/components/AdBanner";

export const metadata: Metadata = {
  title: "React 性能优化实战：Memo、虚拟列表与代码分割",
  description: "从实际项目出发，系统讲解 React 渲染优化的核心技巧，包括 memo、useMemo、虚拟列表和懒加载。",
};

export default function Post() {
  return (
    <article className="container-main py-12 max-w-3xl mx-auto">
      <Link href="/blog" className="text-sm text-primary-600 hover:underline mb-4 inline-block">
        ← 返回博客
      </Link>
      <h1 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-6 leading-tight">
        React 性能优化实战：Memo、虚拟列表与代码分割
      </h1>
      <div className="flex gap-4 text-sm text-gray-400 mb-8">
        <time>2026-04-10</time>
        <span>React</span>
        <span>阅读约 7 分钟</span>
      </div>

      <div className="prose prose-gray max-w-none space-y-6">
        <p className="text-lg text-gray-600 leading-relaxed">
          React 应用在数据量增大或组件层级加深后，渲染性能往往会成为瓶颈。
          本文从实战角度出发，介绍几种最有效的 React 性能优化策略。
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">理解 React 的渲染机制</h2>
        <p>
          在优化之前，必须先理解什么触发了 React 的重新渲染：当组件的 state 变化、父组件重新渲染、
          或者 Context 值变化时，React 会递归地重新渲染子组件树。这意味着即使子组件的 props 没有变化，
          默认情况下它也会跟着父组件一起渲染。
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">React.memo：阻止不必要的渲染</h2>
        <p>
          React.memo 是一个高阶组件，它会对组件的 props 进行浅比较，只有 props 发生变化时才重新渲染。
          这是最直接、最常用的优化手段。
        </p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`const UserCard = React.memo(function UserCard({ user }: { user: User }) {
  return (
    <div className="card">
      <img src={user.avatar} alt={user.name} />
      <h3>{user.name}</h3>
    </div>
  );
});

// 也可以自定义比较函数
const UserCard = React.memo(
  function UserCard({ user }: { user: User }) {
    return <div>{user.name}</div>;
  },
  (prevProps, nextProps) => prevProps.user.id === nextProps.user.id
);`}
        </pre>
        <p>
          <strong>注意：</strong>不要对所有组件无脑加 memo。memo 本身也有比较成本，
          对于 props 经常变化的轻量组件，添加 memo 可能得不偿失。
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">useMemo 和 useCallback</h2>
        <p>
          useMemo 缓存计算结果，useCallback 缓存函数引用。它们主要用于两个场景：
          传递引用类型给 memo 过的子组件，以及避免昂贵的重复计算。
        </p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`function ProductList({ products, filter }: Props) {
  // 缓存过滤后的列表，仅在 products 或 filter 变化时重新计算
  const filtered = useMemo(
    () => products.filter((p) => p.category === filter),
    [products, filter]
  );

  // 缓存事件处理函数，避免子组件的不必要渲染
  const handleClick = useCallback(
    (id: number) => {
      setSelected(id);
    },
    [] // 若无依赖，函数引用永远不变
  );

  return filtered.map((p) => (
    <ProductCard key={p.id} product={p} onClick={handleClick} />
  ));
}`}
        </pre>

        <AdBanner slot="blog-middle-2" />

        <h2 className="text-2xl font-bold mt-10 mb-4">虚拟列表：处理长列表</h2>
        <p>
          当列表有成千上万条数据时，一次性渲染所有 DOM 节点会严重拖慢页面。
          虚拟列表只渲染可视区域内的元素，将 DOM 节点控制在几十到几百个。
        </p>
        <p>推荐使用 react-window 或 @tanstack/react-virtual：</p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`import { FixedSizeList } from "react-window";

function VirtualList({ items }: { items: Item[] }) {
  return (
    <FixedSizeList
      height={600}
      itemCount={items.length}
      itemSize={80}
      width="100%"
    >
      {({ index, style }) => (
        <div style={style}>
          <ItemCard item={items[index]} />
        </div>
      )}
    </FixedSizeList>
  );
}`}
        </pre>

        <h2 className="text-2xl font-bold mt-10 mb-4">代码分割与懒加载</h2>
        <p>
          使用 React.lazy 和 Suspense 按需加载组件，减少首屏 JS 体积。
          Next.js 还提供了 next/dynamic 作为更便捷的选择。
        </p>
        <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg text-sm overflow-x-auto">
{`import dynamic from "next/dynamic";

// 懒加载重型组件，首屏不加载
const HeavyEditor = dynamic(() => import("@/components/Editor"), {
  loading: () => <p>加载中...</p>,
  ssr: false, // 仅在客户端渲染
});`}
        </pre>

        <h2 className="text-2xl font-bold mt-10 mb-4">使用 React DevTools Profiler</h2>
        <p>
          不要凭直觉优化——先用 React DevTools 的 Profiler 面板录制页面交互，
          找出真正耗时长的组件，然后再针对性优化。性能优化有句老话：
          <em>过早优化是万恶之源，数据驱动的优化才是正道</em>。
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">总结</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>先用 Profiler 找出瓶颈，再优化</li>
          <li>React.memo 是最直接的优化手段，但不要滥用</li>
          <li>useMemo / useCallback 在传引用给 memo 子组件时最有价值</li>
          <li>长列表必须使用虚拟滚动</li>
          <li>大型组件按路由或交互拆分，做懒加载</li>
        </ul>

        <AdBanner slot="blog-bottom-2" />
      </div>
    </article>
  );
}
