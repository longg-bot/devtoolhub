import type { Metadata } from "next";
import { Base64Tool } from "./Base64Tool";

export const metadata: Metadata = {
  title: "Base64 在线编解码 — 免费 Base64 编码解码工具",
  description: "免费在线 Base64 编码与解码工具，完美支持中文等 Unicode 字符，即开即用。",
};

export default function Base64Page() {
  return (
    <div className="container-main py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold mb-2">Base64 编解码</h1>
        <p className="text-gray-500">在线 Base64 编码与解码，支持 Unicode 文本。</p>
      </div>
      <Base64Tool />
    </div>
  );
}
