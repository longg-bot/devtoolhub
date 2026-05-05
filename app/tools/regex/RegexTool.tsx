"use client";

import { useState, useMemo } from "react";
import { AdBanner } from "@/components/AdBanner";

export function RegexTool() {
  const [pattern, setPattern] = useState("\\d+");
  const [text, setText] = useState("Phone: 123-456-7890, ID: 999");
  const [flags, setFlags] = useState("g");

  const result = useMemo(() => {
    if (!pattern) return { matches: [], error: null };
    try {
      const re = new RegExp(pattern, flags);
      const matches = Array.from(text.matchAll(re));
      return {
        matches: matches.map((m) => ({
          full: m[0],
          groups: m.groups,
          index: m.index,
          groupsArr: Array.from(m).slice(1),
        })),
        error: null,
      };
    } catch (e: unknown) {
      const err = e as Error;
      return { matches: [], error: err.message };
    }
  }, [pattern, text, flags]);

  function highlightText() {
    if (!pattern || result.error) return text;
    try {
      const re = new RegExp(pattern, flags.includes("g") ? flags : flags + "g");
      const parts: { text: string; match: boolean }[] = [];
      let lastIndex = 0;
      const matches = Array.from(text.matchAll(re));
      for (const m of matches) {
        if (m.index! > lastIndex) {
          parts.push({ text: text.slice(lastIndex, m.index!), match: false });
        }
        parts.push({ text: m[0], match: true });
        lastIndex = m.index! + m[0].length;
      }
      if (lastIndex < text.length) {
        parts.push({ text: text.slice(lastIndex), match: false });
      }
      return parts.length ? parts : [{ text, match: false }];
    } catch {
      return [{ text, match: false }];
    }
  }

  const highlighted = useMemo(highlightText, [text, pattern, flags, result.error]);

  return (
    <div className="space-y-4">
      <div className="flex gap-3 flex-wrap items-end">
        <div className="flex-1 min-w-[200px]">
          <label className="text-sm font-medium text-gray-600 block mb-1">正则表达式 /pattern/</label>
          <input
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="\d+"
            className="w-full px-3 py-2 border rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-600 block mb-1">修饰符</label>
          <input
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
            placeholder="g"
            className="w-24 px-3 py-2 border rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-600 block mb-1">测试文本</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full h-40 p-4 border rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-y"
        />
      </div>

      {result.error && (
        <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm font-mono">{result.error}</div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-gray-600 block mb-1">高亮结果</label>
          <div className="w-full min-h-40 p-4 border rounded-lg bg-white font-mono text-sm whitespace-pre-wrap break-all">
            {Array.isArray(highlighted)
              ? highlighted.map((p, i) =>
                  p.match ? (
                    <mark key={i} className="bg-yellow-200 text-black rounded px-0.5">{p.text}</mark>
                  ) : (
                    <span key={i}>{p.text}</span>
                  )
                )
              : highlighted}
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-600 block mb-1">
            匹配列表 ({result.matches.length})
          </label>
          <div className="w-full min-h-40 p-4 border rounded-lg bg-gray-50 font-mono text-sm max-h-80 overflow-auto">
            {result.matches.length === 0 ? (
              <span className="text-gray-400">无匹配</span>
            ) : (
              result.matches.map((m, i) => (
                <div key={i} className="mb-2 p-2 bg-white rounded border">
                  <span className="text-primary-600">[{i}]</span> &quot;{m.full}&quot;
                  <span className="text-gray-400 text-xs ml-2">位置: {m.index}</span>
                  {m.groupsArr.length > 0 && (
                    <div className="text-xs text-gray-500 mt-1">
                      捕获组: {m.groupsArr.map((g, j) => <span key={j} className="mr-2">[{j}]: {g}</span>)}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <AdBanner slot="regex-bottom" />
    </div>
  );
}
