import Link from "next/link";
import type { LabItem } from "@/data/equipment";

interface EquipmentCardProps {
  item: LabItem;
  isBookmarked: boolean;
  onToggleBookmark: (id: number) => void;
}

export default function EquipmentCard({
  item,
  isBookmarked,
  onToggleBookmark,
}: EquipmentCardProps) {
  const { id, name, category, quantity, status, shortDesc } = item;

  return (
    <div className="relative bg-white rounded-xl shadow hover:shadow-lg transition p-5 flex flex-col">
      <button
        onClick={() => onToggleBookmark(id)}
        aria-label="Закладка"
        className={`absolute top-3 right-3 text-2xl leading-none transition ${
          isBookmarked
            ? "text-yellow-500"
            : "text-gray-300 hover:text-yellow-400"
        }`}
      >
        {isBookmarked ? "★" : "☆"}
      </button>

      <Link href={`/equipment/${id}`} className="flex-1">
        <span
          className={`inline-block text-xs font-semibold px-2 py-1 rounded-full mb-3 ${
            status === "В наличии"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {status}
        </span>

        <h2 className="text-lg font-semibold mb-1">{name}</h2>
        <p className="text-sm text-gray-500 mb-2">{category}</p>
        <p className="text-sm text-gray-700 mb-3 flex-1">{shortDesc}</p>

        <p className="text-sm font-medium">
          Количество: <span className="text-blue-600">{quantity}</span>
        </p>
      </Link>
    </div>
  );
}