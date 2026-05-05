import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-main py-20 text-center">
      <h2 className="text-6xl font-extrabold text-primary-600 mb-4">404</h2>
      <p className="text-gray-500 text-lg mb-8">页面不存在</p>
      <Link href="/" className="btn-primary">
        返回首页
      </Link>
    </div>
  );
}
