import React, {useEffect, useMemo, useState} from 'react';
import {useLatestVersion} from '@docusaurus/plugin-content-docs/client';
import changelogData from '@site/static/data/changelog.json';
import {LANGUAGES, TECHS} from '../data/catalog';

// Дата запуска базы (от неё считается количество дней в работе)
const LAUNCH_DATE = '2026-12-25T00:00:00Z';

function compareVersionsDesc(a, b) {
  const pa = String(a?.version || '0.0.0')
    .split('.')
    .map((n) => parseInt(n, 10) || 0);
  const pb = String(b?.version || '0.0.0')
    .split('.')
    .map((n) => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const diff = (pb[i] || 0) - (pa[i] || 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

function pluralize(count, one, few, many) {
  const abs = Math.abs(count);
  const mod10 = abs % 10;
  const mod100 = abs % 100;

  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

function getDaysRunning() {
  const start = new Date(LAUNCH_DATE).getTime();
  if (Number.isNaN(start)) return 1;
  const diffDays = Math.floor((Date.now() - start) / (1000 * 60 * 60 * 24));
  return Math.max(1, diffDays + 1);
}

export default function StatsSection() {
  const latestVersion = useLatestVersion();

  const currentVersion = useMemo(() => {
    const releases = Array.isArray(changelogData?.releases)
      ? [...changelogData.releases].sort(compareVersionsDesc)
      : [];
    return releases[0]?.version || '0.1.0';
  }, []);

  const articlesCount = latestVersion?.docs?.length || 0;

  const technologiesCount = useMemo(() => {
    const uniqueIds = new Set(
      [...LANGUAGES, ...TECHS].map((item) => item.id).filter(Boolean)
    );
    return uniqueIds.size;
  }, []);

  // Считаем на клиенте после монтирования, чтобы не ловить рассинхрон SSR
  const [daysRunning, setDaysRunning] = useState(1);

  useEffect(() => {
    setDaysRunning(getDaysRunning());
  }, []);

  const statsItems = [
    {
      id: 'version',
      value: currentVersion,
      label: 'версия базы',
      hasAccentBar: true,
    },
    {
      id: 'articles',
      value: String(articlesCount),
      label: `${pluralize(articlesCount, 'статья', 'статьи', 'статей')} в базе`,
      hasAccentBar: false,
    },
    {
      id: 'technologies',
      value: String(technologiesCount),
      label: pluralize(
        technologiesCount,
        'технология уже задокументирована',
        'технологии уже задокументированы',
        'технологий уже задокументировано'
      ),
      hasAccentBar: false,
    },
    {
      id: 'uptime',
      value: String(daysRunning),
      label: `${pluralize(daysRunning, 'день', 'дня', 'дней')} работает база знаний`,
      hasAccentBar: false,
    },
  ];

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
        {statsItems.map((item) => (
          <div
            key={item.id}
            className="relative grid aspect-square grid-rows-[1fr_auto_1fr] border border-[var(--kb-grid)] bg-white p-6 text-center dark:bg-[#101216]"
          >
            <div aria-hidden="true" />

            <div className="flex items-center justify-center">
              <span className="kb-stat-number text-[#0F172A] dark:text-[#F4F5F7]">
                {item.value}
              </span>
            </div>

            <div className="flex items-start justify-center pt-4">
              <span className="max-w-[200px] font-sans text-sm leading-snug text-[#64748B] dark:text-[#8B93A1]">
                {item.label}
              </span>
            </div>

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