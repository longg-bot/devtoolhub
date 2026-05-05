"use client";

import { useState } from "react";
import { AdBanner } from "@/components/AdBanner";

export function Base64Tool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");

  function process() {
    if (!input.trim()) return;
    try {
      if (mode === "encode") {
        setOutput(btoa(unescape(encodeURIComponent(input))));
      } else {
        setOutput(decodeURIComponent(escape(atob(input))));
      }
    } catch {
      setOutput("❌ 处理失败，请检查输入内容。");
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => { setMode("encode"); setOutput(""); }}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            mode === "encode" ? "bg-primary-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          编码
        </button>
        <button
          onClick={() => { setMode("decode"); setOutput(""); }}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            mode === "decode" ? "bg-primary-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          解码
        </button>
        <button onClick={process} className="btn-primary ml-auto">
          执行
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={mode === "encode" ? "输入要编码的文本..." : "输入 Base64 字符串..."}
          className="w-full h-80 p-4 border rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-y"
        />
        <textarea
          value={output}
          readOnly
          className="w-full h-80 p-4 border rounded-lg bg-gray-50 font-mono text-sm resize-y"
        />
      </div>

      <AdBanner slot="base64-bottom" />
    </div>
  );
}
