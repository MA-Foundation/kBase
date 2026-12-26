import React, {useEffect, useMemo, useState} from 'react';
import {useLatestVersion} from '@docusaurus/plugin-content-docs/client';
import {usePluginData} from '@docusaurus/useGlobalData';
import changelogData from '@site/static/data/changelog.json';
import {LANGUAGES, TECHS} from '../data/catalog';

function pluralize(count, one, few, many) {
  const abs = Math.abs(count);
  const mod10 = abs % 10;
  const mod100 = abs % 100;

  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

function getElapsedMeta(builtAt) {
  if (!builtAt) {
    return {value: '0', label: 'часов назад была обновлена'};
  }

  const diffMs = Math.max(0, Date.now() - new Date(builtAt).getTime());
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));

  if (totalHours >= 48) {
    const days = Math.floor(totalHours / 24);
    const word = pluralize(days, 'день', 'дня', 'дней');
    return {
      value: String(days),
      label: `${word} назад была обновлена`,
    };
  }

  const word = pluralize(totalHours, 'час', 'часа', 'часов');
  return {
    value: String(totalHours),
    label: `${word} назад была обновлена`,
  };
}

export default function StatsSection() {
  const latestVersion = useLatestVersion();
  const pluginData = usePluginData('knowbook-latest-news-plugin') || {};

  const currentVersion = changelogData?.releases?.[0]?.version || '0.1.0';
  const articlesCount = latestVersion?.docs?.length || 0;

  const technologiesCount = useMemo(() => {
    const uniqueIds = new Set(
      [...LANGUAGES, ...TECHS].map((item) => item.id).filter(Boolean)
    );
    return uniqueIds.size;
  }, []);

  // Вычисляем время на клиенте после монтирования, чтобы избежать рассинхрона SSR
  const [elapsed, setElapsed] = useState({
    value: '0',
    label: 'часов назад была обновлена',
  });

  useEffect(() => {
    const updateElapsed = () => setElapsed(getElapsedMeta(pluginData.builtAt));
    updateElapsed();

    const timer = window.setInterval(updateElapsed, 60 * 1000);
    return () => window.clearInterval(timer);
  }, [pluginData.builtAt]);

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
      label: `${pluralize(
        technologiesCount,
        'технология уже задокументирована',
        'технологии уже задокументированы',
        'технологий уже задокументировано'
      )}`,
      hasAccentBar: false,
    },
    {
      id: 'updated',
      value: elapsed.value,
      label: elapsed.label,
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