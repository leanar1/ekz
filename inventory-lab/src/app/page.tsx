"use client";

import { useEffect, useMemo, useState } from "react";
import EquipmentCard from "@/components/EquipmentCard";
import { LAB_EQUIPMENT, type EquipmentCategory } from "@/data/equipment";

const CATEGORIES: Array<"Все" | EquipmentCategory> = [
  "Все",
  "Ноутбуки",
  "Периферия",
  "Сетевое",
];

const STORAGE_KEY = "lab-bookmarks";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"Все" | EquipmentCategory>("Все");
  const [sort, setSort] = useState<"asc" | "desc" | "none">("none");
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setBookmarks(parsed);
      }
    } catch {
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
  }, [bookmarks, hydrated]);

  const toggleBookmark = (id: number) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
    );
  };

  const filtered = useMemo(() => {
    let list = [...LAB_EQUIPMENT];

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((e) => e.name.toLowerCase().includes(q));
    }

    if (category !== "Все") {
      list = list.filter((e) => e.category === category);
    }

    if (onlyBookmarked) {
      list = list.filter((e) => bookmarks.includes(e.id));
    }

    if (sort === "asc") {
      list.sort((a, b) => a.quantity - b.quantity);
    } else if (sort === "desc") {
      list.sort((a, b) => b.quantity - a.quantity);
    }

    return list;
  }, [search, category, sort, onlyBookmarked, bookmarks]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Каталог оборудования</h1>

      {/* Панель фильтров */}
      <div className="bg-white rounded-xl shadow p-4 mb-6 flex flex-col md:flex-row md:items-center gap-3">
        <input
          type="text"
          placeholder="Поиск по названию..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value as "Все" | EquipmentCategory)
          }
          className="border rounded-lg px-3 py-2"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as "asc" | "desc" | "none")}
          className="border rounded-lg px-3 py-2"
        >
          <option value="none">Без сортировки</option>
          <option value="asc">Кол-во ↑</option>
          <option value="desc">Кол-во ↓</option>
        </select>

        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={onlyBookmarked}
            onChange={(e) => setOnlyBookmarked(e.target.checked)}
          />
          <span className="text-sm">
            Только отмеченные ({bookmarks.length})
          </span>
        </label>
      </div>

      {/* Сетка карточек */}
      {filtered.length === 0 ? (
        <p className="text-center text-gray-500 py-12">
          Оборудование не найдено
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <EquipmentCard
              key={item.id}
              item={item}
              isBookmarked={bookmarks.includes(item.id)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      )}
    </div>
  );
}