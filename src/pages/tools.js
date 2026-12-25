import React, {useEffect, useState} from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';

export default function ToolsPage() {
  const utilitiesUrl = useBaseUrl('/data/utilities.json');
  const [tools, setTools] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    fetch(utilitiesUrl, {cache: 'no-store'})
      .then(async (res) => {
        const rawText = await res.text();
        if (!res.ok || rawText.trim().startsWith('<')) {
          return [];
        }
        const parsed = JSON.parse(rawText);
        return Array.isArray(parsed) ? parsed : [];
      })
      .then((items) => {
        if (active) {
          setTools(items);
          setLoaded(true);
        }
      })
      .catch(() => {
        if (active) {
          setTools([]);
          setLoaded(true);
        }
      });

    return () => {
      active = false;
    };
  }, [utilitiesUrl]);

  return (
    <Layout
      title="Инструменты — MAF™ kBase"
      description="Полный каталог полезных сервисов, утилит и ресурсов для разработки в базе знаний MAF™ kBase"
    >
      <main className="kb-home flex w-full flex-1 flex-col">
        <section className="relative flex-1 bg-[var(--kb-bg)] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          {/* Заголовок страницы */}
          <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[var(--kb-grid)] pb-5 sm:mb-10 sm:flex-row sm:items-end sm:pb-6">
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[var(--kb-accent)]">
                // Ресурсы и утилиты
              </p>
              <div className="mt-2">
                <h1 className="kb-section-title">Инструменты</h1>
              </div>
            </div>

            <span className="font-mono text-xs text-[var(--kb-muted)]">
              [ СЕРВИСОВ В ПОДБОРКЕ: {tools.length} ]
            </span>
          </div>

          {/* Полная сетка 4 x n */}
          {!loaded ? (
            <div className="border border-dashed border-[var(--kb-grid-strong)] bg-[var(--kb-surface)] px-6 py-14 text-center font-mono text-xs text-[var(--kb-muted)]">
              Загрузка инструментария...
            </div>
          ) : tools.length === 0 ? (
            <div className="border border-dashed border-[var(--kb-grid-strong)] bg-[var(--kb-surface)] px-6 py-14 text-center font-mono text-xs text-[var(--kb-muted)]">
              Список инструментов пуст. Проверь файл static/data/utilities.json.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {tools.map((tool, index) => (
                <a
                  key={tool.id || `${tool.name}-${index}`}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kb-card-link group relative flex min-h-[164px] flex-col justify-between border border-[var(--kb-grid)] bg-[var(--kb-surface)] p-5 transition duration-150 hover:border-[var(--kb-accent)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[var(--kb-grid)] bg-[var(--kb-bg)] p-2.5">
                      <img
                        src={tool.logoUrl}
                        alt={tool.name}
                        loading="lazy"
                        className={`h-full w-full object-contain transition-transform duration-200 group-hover:scale-105 ${
                          tool.invertInDark ? 'dark:invert' : ''
                        }`}
                      />
                    </div>

                    <span className="text-right font-sans text-base font-medium leading-snug text-[var(--kb-text)] transition group-hover:text-[var(--kb-accent)]">
                      {tool.name}
                    </span>
                  </div>

                  <div className="mt-6 flex justify-center border-t border-[var(--kb-grid)] pt-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-[var(--kb-muted)] transition group-hover:text-[var(--kb-accent)]">
                      Перейти →
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>
      </main>
    </Layout>
  );
}