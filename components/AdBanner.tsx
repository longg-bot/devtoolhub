/**
 * 广告占位组件 — 部署后替换为 Google AdSense 代码
 */
export function AdBanner({ slot = "banner" }: { slot?: string }) {
  return (
    <div
      className="my-6 rounded-lg border-2 border-dashed border-gray-300 bg-gray-100 p-6 text-center"
      data-ad-slot={slot}
    >
      <p className="text-sm text-gray-400">
        {/* 部署后插入 Google AdSense 代码 */}
        广告位 — AdSense ready
      </p>
    </div>
  );
}
