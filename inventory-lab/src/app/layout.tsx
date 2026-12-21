import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Инвентарь лаборатории",
  description: "Каталог IT-оборудования",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        <header className="bg-white border-b shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold">
              Инвентарь лаборатории
            </Link>
            <nav className="flex gap-6">
              <Link href="/" className="hover:text-blue-600">
                Каталог
              </Link>
              <Link href="/about" className="hover:text-blue-600">
                О проекте
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
          {children}
        </main>

        <footer className="bg-white border-t">
          <div className="max-w-6xl mx-auto px-4 py-4 text-sm text-gray-600">
          Федоров Иван Юрьевич · Группа 08-23 ИСИП ОФ 9 · Поток 14:00
          </div>
        </footer>
      </body>
    </html>
  );
}