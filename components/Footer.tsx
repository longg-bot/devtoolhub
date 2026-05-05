import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-white mt-16">
      <div className="container-main py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold text-primary-600 mb-3">DevToolHub</h3>
            <p className="text-sm text-gray-500">
              免费在线开发工具 & 高质量编程教程，助力开发者提升效率。
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">快速链接</h4>
            <div className="space-y-2 text-sm text-gray-500">
              <Link href="/tools" className="block hover:text-primary-600">在线工具</Link>
              <Link href="/blog" className="block hover:text-primary-600">技术博客</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3">热门工具</h4>
            <div className="space-y-2 text-sm text-gray-500">
              <Link href="/tools/json" className="block hover:text-primary-600">JSON 格式化</Link>
              <Link href="/tools/base64" className="block hover:text-primary-600">Base64 编解码</Link>
              <Link href="/tools/regex" className="block hover:text-primary-600">正则测试</Link>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} DevToolHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
