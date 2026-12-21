export default function AboutPage() {
    return (
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold mb-4">О проекте</h1>
        <p className="text-gray-700 mb-4">
          «Инвентарь лаборатории» — учебный проект: каталог IT-оборудования с
          поиском, фильтрацией, сортировкой и системой закладок. Данные хранятся
          локально в файле <code>src/data/equipment.ts</code>, закладки — в
          LocalStorage браузера.
        </p>
        <p className="text-gray-700">
          Автор: <strong>Федоров Иван Юрьевич</strong>, группа{" 08-23 ИСИП ОФ 9"}
          <strong></strong>, поток 14:00.
        </p>
      </div>
    );
  }