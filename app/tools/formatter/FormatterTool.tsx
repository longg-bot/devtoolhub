"use client";

import { useState } from "react";
import { AdBanner } from "@/components/AdBanner";

type Lang = "js" | "css" | "html";

function formatJS(code: string): string {
  try {
    const formatted = new Function(`return (${JSON.stringify(code)})`)();
    return JSON.stringify(formatted, null, 2);
  } catch {
    // 简单美化：在 { } ; 后换行缩进
    let result = "";
    let indent = 0;
    const lines = code.replace(/([{};])/g, "\n$1\n").split("\n");
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      if (trimmed === "}" || trimmed === ")" || trimmed === "]") indent = Math.max(0, indent - 1);
      result += "  ".repeat(indent) + trimmed + "\n";
      if (trimmed === "{" || trimmed === "(" || trimmed === "[") indent++;
    }
    return result.trim();
  }
}

function formatCSS(code: string): string {
  return code
    .replace(/\s*{\s*/g, " {\n  ")
    .replace(/\s*;\s*/g, ";\n  ")
    .replace(/\s*}\s*/g, "\n}\n\n")
    .replace(/\n\s+\n/g, "\n")
    .trim();
}

function formatHTML(code: string): string {
  let result = "";
  let indent = 0;
  const tokens = code
    .replace(/</g, "\n<")
    .replace(/>/g, ">\n")
    .split("\n")
    .filter(Boolean);
  for (const token of tokens) {
    const trimmed = token.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith("</")) indent = Math.max(0, indent - 1);
    result += "  ".repeat(indent) + trimmed + "\n";
    if (trimmed.startsWith("<") && !trimmed.startsWith("</") && !trimmed.endsWith("/>") && !trimmed.startsWith("<!")) {
      indent++;
    }
  }
  return result.trim();
}

function minify(code: string, lang: Lang): string {
  switch (lang) {
    case "js":
      return code
        .replace(/\/\/.*$/gm, "")
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/\s+/g, " ")
        .trim();
    case "css":
      return code.replace(/\s+/g, " ").replace(/\s*([{}:;,])\s*/g, "$1").trim();
    case "html":
      return code.replace(/\s+/g, " ").replace(/>\s+</g, "><").trim();
  }
}

export function FormatterTool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [lang, setLang] = useState<Lang>("js");
  const [mode, setMode] = useState<"format" | "minify">("format");

  function process() {
    if (!input.trim()) return;
    setOutput(mode === "format" ? format(input, lang) : minify(input, lang));
  }

  function format(code: string, language: Lang): string {
    switch (language) {
      case "js": return formatJS(code);
      case "css": return formatCSS(code);
      case "html": return formatHTML(code);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value as Lang)}
          className="px-3 py-2 rounded-lg border text-sm"
        >
          <option value="js">JavaScript / TypeScript</option>
          <option value="css">CSS</option>
          <option value="html">HTML</option>
        </select>
        <button
          onClick={() => setMode("format")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            mode === "format" ? "bg-primary-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          格式化
        </button>
        <button
          onClick={() => setMode("minify")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            mode === "minify" ? "bg-primary-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          压缩
        </button>
        <button onClick={process} className="btn-primary ml-auto">
          执行
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="粘贴代码..."
          className="w-full h-96 p-4 border rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-y"
        />
        <textarea
          value={output}
          readOnly
          className="w-full h-96 p-4 border rounded-lg bg-gray-50 font-mono text-sm resize-y"
        />
      </div>

      <AdBanner slot="formatter-bottom" />
    </div>
  );
}
