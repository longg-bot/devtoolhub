import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Code2, FileJson, Regex, Type, Wand2 } from "lucide-react";

export const metadata: Metadata = {
  title: "在线开发工具 — 免费 JSON 格式化、Base64 编解码等",
  description: "免费在线开发工具集合：JSON 格式化、Base64 编解码、正则测试、代码格式化、文本对比，无需注册即开即用。",
};

const tools = [
  {
    href: "/tools/json",
    icon: FileJson,
    name: "JSON 格式化 & 验证",
    desc: "JSON 美化、压缩、验证语法、转义/反转义，支持树形结构化查看。",
    tags: ["JSON", "格式化", "验证"],
  },
  {
    href: "/tools/base64",
    icon: Code2,
    name: "Base64 编解码",
    desc: "在线 Base64 编码与解码工具，完美支持中文等 Unicode 字符。",
    tags: ["Base64", "编码", "解码"],
  },
  {
    href: "/tools/regex",
    icon: Regex,
    name: "正则表达式测试器",
    desc: "可视化正则匹配测试，支持 g/i/m/s 修饰符，实时高亮匹配结果。",
    tags: ["正则", "Regex", "匹配"],
  },
  {
    href: "/tools/formatter",
    icon: Wand2,
    name: "代码格式化 & 压缩",
    desc: "支持 JavaScript、TypeScript、CSS、HTML 代码的一键格式化和压缩。",
    tags: ["代码", "格式化", "压缩"],
  },
  {
    href: "/tools/diff",
    icon: Type,
    name: "文本差异对比",
    desc: "逐行对比两段文本，高亮显示新增、删除和修改的内容。",
    tags: ["Diff", "对比", "差异"],
  },
];

export default function ToolsPage() {
  return (
    <div className="container-main py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold mb-4">🛠️ 在线开发工具</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          精选实用免费工具，无需注册下载，打开即用。持续更新中...
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="group rounded-xl border bg-white p-6 hover:shadow-lg hover:border-primary-200 transition-all"
          >
            <t.icon className="h-10 w-10 mb-4 text-primary-600" />
            <h3 className="font-semibold text-lg mb-2 group-hover:text-primary-600 transition-colors flex items-center gap-2">
              {t.name} <ArrowUpRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </h3>
            <p className="text-sm text-gray-500 mb-3">{t.desc}</p>
            <div className="flex gap-2 flex-wrap">
              {t.tags.map((tag) => (
                <span key={tag} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded">
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
