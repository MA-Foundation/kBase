import React from 'react';

const STATS_ITEMS = [
  {
    id: 'version',
    value: '0.1.0',
    label: 'версия базы',
    hasAccentBar: true,
  },
  {
    id: 'articles',
    value: '0',
    label: 'статей в базе',
    hasAccentBar: false,
  },
  {
    id: 'technologies',
    value: '0',
    label: 'технологий уже задокументировано',
    hasAccentBar: false,
  },
  {
    id: 'updated',
    value: '0',
    label: 'часов назад была обновлена',
    hasAccentBar: false,
  },
];

export default function StatsSection() {
  return (
    <section className="border-b border-[var(--kb-grid)] bg-[var(--kb-bg)] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
      <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[var(--kb-grid)] pb-5 sm:mb-10 sm:flex-row sm:items-end sm:pb-6">
        <div>
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[var(--kb-accent)]">
            05 // Метрики проекта
          </p>
          <div className="mt-2">
            <h2 className="kb-section-title">Статистика базы</h2>
          </div>
        </div>

        <span className="font-mono text-xs text-[var(--kb-muted)]">
          [ СВОДКА KBASE ]
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS_ITEMS.map((item) => (
          <div
            key={item.id}
            className="relative grid aspect-square grid-rows-[1fr_auto_1fr] border border-[var(--kb-grid)] bg-white p-6 text-center dark:bg-[#101216]"
          >
            {/* Верхняя пустая зона (для идеального вертикального центра числа) */}
            <div aria-hidden="true" />

            {/* Крупное число строго по вертикальному центру */}
            <div className="flex items-center justify-center">
              <span className="kb-stat-number text-[#0F172A] dark:text-[#F4F5F7]">
                {item.value}
              </span>
            </div>

            {/* Короткая серая подпись снизу */}
            <div className="flex items-start justify-center pt-4">
              <span className="max-w-[200px] font-sans text-sm leading-snug text-[#64748B] dark:text-[#8B93A1]">
                {item.label}
              </span>
            </div>

            {/* Тонкая зелёная полоска внизу у первого квадрата */}
            {item.hasAccentBar && (
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--kb-accent)]"
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}