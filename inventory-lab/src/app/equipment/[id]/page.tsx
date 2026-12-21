import Link from "next/link";
import { notFound } from "next/navigation";
import { LAB_EQUIPMENT } from "@/data/equipment";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EquipmentPage({ params }: PageProps) {
  const { id } = await params;

  const item = LAB_EQUIPMENT.find((e) => e.id === Number(id));

  if (!item) {
    notFound();
  }

  return (
    <div className="max-w-2xl">
      <Link
        href="/"
        className="text-blue-600 hover:underline inline-block mb-4"
      >
        ← Назад к каталогу
      </Link>

      <div className="bg-white rounded-xl shadow p-6">
        <span
          className={`inline-block text-xs font-semibold px-2 py-1 rounded-full mb-3 ${
            item.status === "В наличии"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {item.status}
        </span>

        <h1 className="text-3xl font-bold mb-2">{item.name}</h1>
        <p className="text-gray-500 mb-4">{item.category}</p>

        <p className="text-gray-700 mb-2">{item.shortDesc}</p>
        <p className="text-gray-700 mb-4">{item.fullDesc}</p>

        <p className="mb-6">
          Количество единиц:{" "}
          <span className="font-semibold text-blue-600">{item.quantity}</span>
        </p>

        <h2 className="text-xl font-semibold mb-2">Характеристики</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          {item.specs.map((spec, i) => (
            <li key={i}>{spec}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}