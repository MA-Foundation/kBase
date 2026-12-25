import React, {useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import appsData from '@site/static/data/apps.json';

const DEFAULT_CATEGORIES = [
  {id: 'programs', label: 'Программы'},
  {id: 'games', label: 'Игры'},
];

const TYPE_BADGE_META = {
  programs: {
    label: 'Программа',
    badgeClass:
      'border-[#15803D] bg-[#15803D]/10 text-[#15803D] dark:border-[#4ADE80] dark:bg-[#4ADE80]/10 dark:text-[#4ADE80]',
  },
  games: {
    label: 'Игра',
    badgeClass:
      'border-[var(--kb-grid-strong)] bg-[var(--kb-bg)] text-[var(--kb-text)]',
  },
};

function AppCardIcon({icon, name}) {
  if (!icon) {
    return (
      <span className="font-mono text-sm font-semibold uppercase text-[var(--kb-muted)]">
        {(name || '?').slice(0, 2)}
      </span>
    );
  }

  if (typeof icon === 'string') {
    return (
      <img
        src={icon}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="h-6 w-6 object-contain"
      />
    );
  }

  return (
    <>
      {icon.light && (
        <img
          src={icon.light}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-6 w-6 object-contain dark:hidden"
        />
      )}
      {icon.dark && (
        <img
          src={icon.dark}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="hidden h-6 w-6 object-contain dark:block"
        />
      )}
    </>
  );
}

function CardWrapper({url, className, children}) {
  const isExternal = /^https?:\/\//i.test(url || '');

  if (isExternal) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={url || '#'} className={className}>
      {children}
    </Link>
  );
}

export default function AppsPage() {
  const categories =
    Array.isArray(appsData.categories) && appsData.categories.length > 0
      ? appsData.categories
      : DEFAULT_CATEGORIES;

  const items = Array.isArray(appsData.items) ? appsData.items : [];

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default'); // 'default' | 'az' | 'za' | 'newest'
  const [searchQuery, setSearchQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts = {all: items.length};
    for (const cat of categories) {
      counts[cat.id] = 0;
    }
    for (const item of items) {
      counts[item.categoryId] = (counts[item.categoryId] || 0) + 1;
    }
    return counts;
  }, [items, categories]);

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = items.filter((item) => {
      if (selectedCategory !== 'all' && item.categoryId !== selectedCategory) {
        return false;
      }
      if (!q) return true;

      const haystack = [
        item.name,
        item.description,
        item.license,
        ...(item.platforms || []),
        ...(item.tags || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });

    if (sortBy === 'az') {
      return [...filtered].sort((a, b) =>
        a.name.localeCompare(b.name, 'ru', {sensitivity: 'base'})
      );
    }
    if (sortBy === 'za') {
      return [...filtered].sort((a, b) =>
        b.name.localeCompare(a.name, 'ru', {sensitivity: 'base'})
      );
    }
    if (sortBy === 'newest') {
      return [...filtered].sort(
        (a, b) => new Date(b.addedAt || 0) - new Date(a.addedAt || 0)
      );
    }

    return filtered;
  }, [items, selectedCategory, searchQuery, sortBy]);

  return (
    <Layout
      title="Программы и игры — MAF™ kBase"
      description="Подборка полезных программ и игр от авторов базы знаний MAF™ kBase"
    >
      <main className="kb-home flex w-full flex-1 flex-col">
        <section className="relative flex-1 bg-[var(--kb-bg)] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          {/* Шапка страницы */}
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[var(--kb-grid)] pb-5 sm:mb-10 sm:flex-row sm:items-end sm:pb-6">
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[var(--kb-accent)]">
                // Подборка софта и игр
              </p>
              <div className="mt-2">
                <h1 className="kb-section-title">Программы и игры</h1>
              </div>
              <p className="max-w-2xl pt-3.5 font-sans text-sm leading-relaxed text-[var(--kb-muted)]">
                Инструменты для работы, творчества и отдыха, которыми пользуемся сами и можем смело рекомендовать.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-[var(--kb-muted)]">
                [ ВСЕГО В КАТАЛОГЕ: {items.length} ]
              </span>
            </div>
          </div>

          {/* Двухколоночная сетка: слева фильтр категорий, справа панель и сетка 2×n */}
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[260px_1fr] lg:gap-8">
            {/* Левая колонка: Категории */}
            <aside className="border border-[var(--kb-grid)] bg-[var(--kb-surface)] p-4 lg:sticky lg:top-20">
              <div className="mb-3 border-b border-[var(--kb-grid)] pb-2.5 font-mono text-[11px] uppercase tracking-wider text-[var(--kb-muted)]">
                Разделы
              </div>

              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`flex w-full cursor-pointer items-center justify-between border px-3 py-2 text-left font-sans text-sm transition ${
                    selectedCategory === 'all'
                      ? 'border-[var(--kb-accent)] bg-[var(--kb-accent)]/10 font-medium text-[var(--kb-accent)]'
                      : 'border-transparent bg-transparent text-[var(--kb-text)] hover:border-[var(--kb-grid)] hover:bg-[var(--kb-bg)]'
                  }`}
                >
                  <span>Все позиции</span>
                  <span className="font-mono text-xs opacity-75">
                    {categoryCounts.all || 0}
                  </span>
                </button>

                {categories.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`flex w-full cursor-pointer items-center justify-between border px-3 py-2 text-left font-sans text-sm transition ${
                        active
                          ? 'border-[var(--kb-accent)] bg-[var(--kb-accent)]/10 font-medium text-[var(--kb-accent)]'
                          : 'border-transparent bg-transparent text-[var(--kb-text)] hover:border-[var(--kb-grid)] hover:bg-[var(--kb-bg)]'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span className="font-mono text-xs opacity-75">
                        {categoryCounts[cat.id] || 0}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Правая колонка: поиск/сортировка + сетка 2×n */}
            <div className="flex min-w-0 flex-col gap-5">
              {/* Панель поиска и сортировки */}
              <div className="flex flex-col gap-3 border border-[var(--kb-grid)] bg-[var(--kb-surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Поиск по названию, тегам, ОС..."
                  className="w-full border border-[var(--kb-grid-strong)] bg-[var(--kb-bg)] px-3 py-1.5 font-sans text-sm text-[var(--kb-text)] outline-none focus:border-[var(--kb-accent)] sm:max-w-xs"
                />

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label="Фильтр по типу"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="border border-[var(--kb-grid-strong)] bg-[var(--kb-bg)] px-2.5 py-1.5 font-mono text-xs text-[var(--kb-text)] outline-none focus:border-[var(--kb-accent)]"
                  >
                    <option value="all">Тип: Все</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="Сортировка"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border border-[var(--kb-grid-strong)] bg-[var(--kb-bg)] px-2.5 py-1.5 font-mono text-xs text-[var(--kb-text)] outline-none focus:border-[var(--kb-accent)]"
                  >
                    <option value="default">По умолчанию</option>
                    <option value="newest">Сначала новые</option>
                    <option value="az">По алфавиту (А → Я)</option>
                    <option value="za">По алфавиту (Я → А)</option>
                  </select>
                </div>
              </div>

              {/* Сетка карточек 2 × n */}
              {visibleItems.length === 0 ? (
                <div className="border border-dashed border-[var(--kb-grid-strong)] bg-[var(--kb-surface)] px-6 py-14 text-center font-mono text-xs text-[var(--kb-muted)]">
                  По текущему фильтру ничего не найдено.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {visibleItems.map((item) => {
                    const typeMeta = TYPE_BADGE_META[item.categoryId] || {
                      label: item.categoryId,
                      badgeClass:
                        'border-[var(--kb-grid-strong)] bg-[var(--kb-bg)] text-[var(--kb-muted)]',
                    };

                    return (
                      <CardWrapper
                        key={item.id}
                        url={item.url}
                        className="group flex flex-col justify-between gap-4 border border-[var(--kb-grid)] bg-[var(--kb-surface)] p-5 text-inherit !no-underline transition duration-150 hover:border-[var(--kb-accent)] hover:!no-underline"
                      >
                        <div className="flex flex-col gap-3">
                          {/* Верх: логотип + название + тип + стрелка */}
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3.5">
                              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--kb-grid)] bg-[var(--kb-bg)] p-2">
                                <AppCardIcon icon={item.icon} name={item.name} />
                              </div>

                              <div className="flex flex-col gap-1">
                                <h2 className="m-0 font-serif text-lg font-medium leading-tight text-[var(--kb-text)] transition group-hover:text-[var(--kb-accent)]">
                                  {item.name}
                                </h2>
                                <span
                                  className={`inline-block w-fit border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${typeMeta.badgeClass}`}
                                >
                                  {typeMeta.label}
                                </span>
                              </div>
                            </div>

                            <span
                              aria-hidden="true"
                              className="font-mono text-sm text-[var(--kb-muted)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--kb-accent)]"
                            >
                              ↗
                            </span>
                          </div>

                          {/* Описание */}
                          <p className="m-0 font-sans text-sm leading-relaxed text-[var(--kb-muted)]">
                            {item.description}
                          </p>
                        </div>

                        {/* Низ: платформы + лицензия + теги */}
                        <div className="flex flex-col gap-2.5 border-t border-[var(--kb-grid)] pt-3">
                          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--kb-muted)]">
                            <span>
                              {Array.isArray(item.platforms) &&
                              item.platforms.length > 0
                                ? item.platforms.join(' · ')
                                : 'Кроссплатформенно'}
                            </span>

                            {item.license && (
                              <span className="border border-[var(--kb-grid-strong)] bg-[var(--kb-bg)] px-1.5 py-0.5 text-[10px] text-[var(--kb-text)]">
                                {item.license}
                              </span>
                            )}
                          </div>

                          {Array.isArray(item.tags) && item.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="border border-[var(--kb-grid)] bg-[var(--kb-bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--kb-muted)]"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </CardWrapper>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}