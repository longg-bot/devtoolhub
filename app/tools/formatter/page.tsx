import type { Metadata } from "next";
import { FormatterTool } from "./FormatterTool";

export const metadata: Metadata = {
  title: "代码在线格式化 & 压缩 — JS/TS/CSS/HTML 美化工具",
  description: "免费在线代码格式化工具，支持 JavaScript、TypeScript、CSS、HTML 代码的一键美化和压缩。",
};

export default function FormatterPage() {
  return (
    <div className="container-main py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold mb-2">代码格式化 & 压缩</h1>
        <p className="text-gray-500">支持 JS/TS/CSS/HTML，一键美化或压缩代码。</p>
      </div>
      <FormatterTool />
    </div>
  );
}
