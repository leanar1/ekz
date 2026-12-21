import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-5xl font-bold mb-4">404</h1>
      <p className="text-gray-600 mb-6">Оборудование не найдено</p>
      <Link href="/" className="text-blue-600 hover:underline">
        ← Вернуться в каталог
      </Link>
    </div>
  );
}