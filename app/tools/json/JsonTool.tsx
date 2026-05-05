"use client";

import { useState } from "react";
import { AdBanner } from "@/components/AdBanner";

const SAMPLE = '{"name":"DevToolHub","version":"1.0","features":["json","base64","regex"],"active":true}';

export function JsonTool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"format" | "minify" | "validate" | "escape">("format");
  const [indent, setIndent] = useState(2);

  function process() {
    setError("");
    if (!input.trim()) return;

    try {
      switch (mode) {
        case "format": {
          const parsed = JSON.parse(input);
          setOutput(JSON.stringify(parsed, null, indent));
          break;
        }
        case "minify": {
          const parsed = JSON.parse(input);
          setOutput(JSON.stringify(parsed));
          break;
        }
        case "validate": {
          JSON.parse(input);
          setOutput("✅ JSON 语法正确，结构有效。");
          break;
        }
        case "escape": {
          setOutput(JSON.stringify(input));
          break;
        }
      }
    } catch (e) {
      if (e instanceof SyntaxError) {
        setError(`语法错误：${e.message}`);
      } else {
        setError(`处理失败：${String(e)}`);
      }
      setOutput("");
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(["format", "minify", "validate", "escape"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              mode === m
                ? "bg-primary-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {m === "format" && "美化"}
            {m === "minify" && "压缩"}
            {m === "validate" && "验证"}
            {m === "escape" && "转义"}
          </button>
        ))}
        {mode === "format" && (
          <select
            value={indent}
            onChange={(e) => setIndent(Number(e.target.value))}
            className="px-3 py-2 rounded-lg border text-sm"
          >
            <option value={2}>缩进 2</option>
            <option value={4}>缩进 4</option>
          </select>
        )}
        <button onClick={() => setInput(SAMPLE)} className="px-3 py-2 text-sm text-primary-600 hover:underline">
          加载示例
        </button>
        <button onClick={process} className="btn-primary ml-auto">
          处理
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-gray-600 mb-1 block">输入</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='粘贴 JSON 文本，例如：{"hello":"world"}'
            className="w-full h-80 p-4 border rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-y"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-600 mb-1 block">输出</label>
          <textarea
            value={error || output}
            readOnly
            className={`w-full h-80 p-4 border rounded-lg font-mono text-sm resize-y ${
              error ? "text-red-600 bg-red-50" : "bg-gray-50"
            }`}
          />
        </div>
      </div>

      <AdBanner slot="json-bottom" />
    </div>
  );
}
