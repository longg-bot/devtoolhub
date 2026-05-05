"use client";

import { useState, useMemo } from "react";
import { AdBanner } from "@/components/AdBanner";

interface DiffLine {
  type: "same" | "added" | "removed";
  text: string;
  num?: number;
}

function computeDiff(left: string, right: string): DiffLine[] {
  const leftLines = left.split("\n");
  const rightLines = right.split("\n");

  // LCS-based diff
  const m = leftLines.length;
  const n = rightLines.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (leftLines[i - 1] === rightLines[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  const result: DiffLine[] = [];
  let i = m, j = n;

  // 倒推收集差异行
  const temp: DiffLine[] = [];
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && leftLines[i - 1] === rightLines[j - 1]) {
      temp.push({ type: "same", text: leftLines[i - 1], num: j });
      i--;
      j--;
    } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
      temp.push({ type: "added", text: rightLines[j - 1], num: j });
      j--;
    } else if (i > 0) {
      temp.push({ type: "removed", text: leftLines[i - 1], num: i });
      i--;
    }
  }

  return temp.reverse();
}

export function DiffTool() {
  const [left, setLeft] = useState("");
  const [right, setRight] = useState("");

  const result = useMemo(() => computeDiff(left, right), [left, right]);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-gray-600 mb-1 block">原始文本</label>
          <textarea
            value={left}
            onChange={(e) => setLeft(e.target.value)}
            placeholder="粘贴原始文本..."
            className="w-full h-64 p-4 border rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-y"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-600 mb-1 block">对比文本</label>
          <textarea
            value={right}
            onChange={(e) => setRight(e.target.value)}
            placeholder="粘贴对比文本..."
            className="w-full h-64 p-4 border rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-y"
          />
        </div>
      </div>

      {(left || right) && (
        <div>
          <label className="text-sm font-medium text-gray-600 mb-1 block">
            对比结果 ({result.filter((l) => l.type !== "same").length} 处差异)
          </label>
          <div className="border rounded-lg bg-white font-mono text-sm max-h-96 overflow-auto">
            {result.map((line, i) => (
              <div
                key={i}
                className={`flex px-4 py-0.5 ${
                  line.type === "added"
                    ? "bg-green-50 text-green-800"
                    : line.type === "removed"
                    ? "bg-red-50 text-red-800"
                    : ""
                }`}
              >
                <span className="w-6 text-gray-400 text-xs flex-shrink-0 select-none">
                  {line.type === "added" ? "+" : line.type === "removed" ? "-" : " "}
                </span>
                <span className="w-10 text-gray-400 text-xs flex-shrink-0 select-none">
                  {line.num || ""}
                </span>
                <span className="whitespace-pre-wrap break-all">{line.text}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <AdBanner slot="diff-bottom" />
    </div>
  );
}
