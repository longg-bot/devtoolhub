import type { Metadata } from "next";
import { JsonTool } from "./JsonTool";

export const metadata: Metadata = {
  title: "JSON 在线格式化 & 验证 — 免费 JSON 美化压缩工具",
  description:
    "免费在线 JSON 格式化工具：JSON 美化、压缩、语法验证、转义/反转义。支持树形查看，即开即用。",
};

export default function JsonPage() {
  return (
    <div className="container-main py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold mb-2">JSON 格式化 & 验证</h1>
        <p className="text-gray-500">
          粘贴 JSON 文本，一键美化、压缩或验证语法错误。
        </p>
      </div>
      <JsonTool />
    </div>
  );
}
