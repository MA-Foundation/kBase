import React, {useMemo, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import {PROPOSE_TOPIC_URL, ROADMAP_DATA} from '../data/roadmap';

const STATUS_META = {
  documented: {
    label: 'Задокументировано',
    short: 'Готово',
    badgeClass:
      'border-[#15803D] bg-[#15803D]/10 text-[#15803D] dark:border-[#4ADE80] dark:bg-[#4ADE80]/10 dark:text-[#4ADE80]',
    nodeBorder: 'border-[#15803D]/45 dark:border-[#4ADE80]/45',
  },
  inProgress: {
    label: 'В процессе',
    short: 'В работе',
    badgeClass:
      'border-neutral-500 bg-neutral-500/10 text-neutral-700 dark:border-neutral-400 dark:text-neutral-300',
    nodeBorder: 'border-[var(--kb-grid-strong)]',
  },
  planned: {
    label: 'Запланировано',
    short: 'В планах',
    badgeClass:
      'border-dashed border-[var(--kb-grid-strong)] bg-transparent text-[var(--kb-muted)]',
    nodeBorder: 'border-dashed border-[var(--kb-grid-strong)]',
  },
};

const FLOW_COLS = 4;
const HOME_TABLE_LIMIT = 8;

export default function RoadmapSection({unbounded = false}) {
  const fullRowCount = Math.max(
    1,
    ROADMAP_DATA.documented.length,
    ROADMAP_DATA.inProgress.length,
    ROADMAP_DATA.planned.length
  );
  const visibleRowCount = unbounded
    ? fullRowCount
    : Math.min(fullRowCount, HOME_TABLE_LIMIT);

  const flowScrollRef = useRef(null);
  const nodeRefs = useRef({});

  const allNodes = useMemo(
    () => [
      ...ROADMAP_DATA.documented.map((item) => ({...item, status: 'documented'})),
      ...ROADMAP_DATA.inProgress.map((item) => ({...item, status: 'inProgress'})),
      ...ROADMAP_DATA.planned.map((item) => ({...item, status: 'planned'})),
    ],
    []
  );

  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(allNodes[0]?.id || null);
  const [hoveredId, setHoveredId] = useState(null);

  const selectedNode =
    allNodes.find((n) => n.id === selectedId) || allNodes[0] || null;

  const flowRows = useMemo(() => {
    const rows = [];
    for (let i = 0; i < allNodes.length; i += FLOW_COLS) {
      rows.push(allNodes.slice(i, i + FLOW_COLS));
    }
    return rows;
  }, [allNodes]);

  const handleSelectFromTable = (id) => {
    setSelectedId(id);

    const targetNode = nodeRefs.current[id];
    if (!targetNode) return;

    targetNode.scrollIntoView({behavior: 'smooth', block: 'center'});
  };

  useBrokenLinks().collectAnchor('roadmap');

  const renderProposeButton = (extraClass = '') =>
    /^https?:\/\//i.test(PROPOSE_TOPIC_URL) ? (
      <a
        href={PROPOSE_TOPIC_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`kb-btn-secondary py-3.5 text-center ${extraClass}`}
      >
        <span>Предложить тему на GitHub</span>
        <span aria-hidden="true">↗</span>
      </a>
    ) : (
      <Link
        to={PROPOSE_TOPIC_URL}
        className={`kb-btn-secondary py-3.5 text-center ${extraClass}`}
      >
        <span>Предложить тему</span>
        <span aria-hidden="true">→</span>
      </Link>
    );

  return (
    <section
      id="roadmap"
      className="border-b border-[var(--kb-grid)] bg-[var(--kb-surface)] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
    >
      {/* Заголовок секции */}
      <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[var(--kb-grid)] pb-5 sm:mb-10 sm:flex-row sm:items-end sm:pb-6">
        <div>
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[var(--kb-accent)]">
            {unbounded ? '// План развития' : '04 // План развития'}
          </p>
          <div className="mt-2">
            {unbounded ? (
              <h1 className="kb-section-title">Дорожная карта</h1>
            ) : (
              <h2 className="kb-section-title">Дорожная карта</h2>
            )}
          </div>
        </div>

        <span className="font-mono text-xs text-[var(--kb-muted)]">
          [ ВСЕГО ЭТАПОВ: {allNodes.length} ]
        </span>
      </div>

      {/* 1. Таблица статусов */}
      <div className="overflow-x-auto border border-[var(--kb-grid-strong)]">
        <table className="kb-roadmap-table min-w-[540px]">
          <thead>
            <tr>
              <th className="font-serif text-base font-medium sm:text-lg">
                Задокументировано
              </th>
              <th className="font-serif text-base font-medium sm:text-lg">
                В процессе
              </th>
              <th className="font-serif text-base font-medium sm:text-lg">
                Запланировано
              </th>
            </tr>
          </thead>
          <tbody>
            {Array.from({length: visibleRowCount}).map((_, rowIdx) => {
              const docItem = ROADMAP_DATA.documented[rowIdx];
              const progItem = ROADMAP_DATA.inProgress[rowIdx];
              const planItem = ROADMAP_DATA.planned[rowIdx];

              const renderCell = (item) => {
                if (!item) {
                  return <span className="font-mono text-xs opacity-30">—</span>;
                }

                // На главной: если есть ссылка на готовый раздел — ведём туда, иначе на /roadmap
                if (!unbounded) {
                  return (
                    <Link
                      to={item.href || '/roadmap'}
                      className="font-sans text-sm font-medium text-inherit no-underline transition hover:text-[var(--kb-accent)] hover:underline hover:underline-offset-4"
                    >
                      {item.name}
                    </Link>
                  );
                }

                const isHighlighted =
                  hoveredId === item.id || selectedId === item.id;
                return (
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => handleSelectFromTable(item.id)}
                    className={`w-full cursor-pointer border-0 bg-transparent p-0 text-left font-sans text-sm font-medium transition ${
                      isHighlighted
                        ? 'text-[var(--kb-accent)] underline underline-offset-4'
                        : 'text-inherit hover:text-[var(--kb-accent)]'
                    }`}
                  >
                    {item.name}
                  </button>
                );
              };

              return (
                <tr key={rowIdx}>
                  <td>{renderCell(docItem)}</td>
                  <td>{renderCell(progItem)}</td>
                  <td>{renderCell(planItem)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {!unbounded && fullRowCount > HOME_TABLE_LIMIT && (
        <p className="mt-3 mb-0 font-mono text-xs text-[var(--kb-muted)]">
          <br />
          <b>Внимание!</b> Здесь показаны только первые {HOME_TABLE_LIMIT} строк. Все {allNodes.length} этапов и детали — на полной странице карты.
        </p>
      )}

      {/* На главной: компактные кнопки без тяжёлой блок-схемы */}
      {!unbounded && (
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link to="/roadmap" className="kb-btn-primary w-full py-3.5 text-center">
            <span>Открыть интерактивную схему</span>
            <span aria-hidden="true">→</span>
          </Link>
          {renderProposeButton('w-full')}
        </div>
      )}

      {/* На отдельной странице /roadmap: полная интерактивная блок-схема */}
      {unbounded && (
        <>
          <div className="mt-10 border border-[var(--kb-grid)] bg-[var(--kb-bg)] p-4 sm:p-6 lg:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--kb-grid)] pb-4">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--kb-muted)]">
                Интерактивная схема маршрута
              </span>

              <div className="flex flex-wrap items-center gap-2">
                {[
                  {key: 'all', label: 'Все'},
                  {key: 'documented', label: 'Задокументировано'},
                  {key: 'inProgress', label: 'В процессе'},
                  {key: 'planned', label: 'Запланировано'},
                ].map((tab) => {
                  const active = activeFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveFilter(tab.key)}
                      className={`cursor-pointer border px-3 py-1 font-mono text-[11px] transition ${
                        active
                          ? 'border-[var(--kb-accent)] bg-[var(--kb-accent)] text-white dark:text-[#090A0C]'
                          : 'border-[var(--kb-grid-strong)] bg-[var(--kb-surface)] text-[var(--kb-muted)] hover:text-[var(--kb-text)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div ref={flowScrollRef} className="px-0.5 py-1">
              {/* Десктоп-змейка */}
              <div className="hidden flex-col gap-3 lg:flex">
                {flowRows.map((row, rowIndex) => {
                  const isReversed = rowIndex % 2 === 1;
                  const hasNextRow = rowIndex < flowRows.length - 1;

                  return (
                    <React.Fragment key={rowIndex}>
                      <div
                        style={{
                          gridTemplateColumns: '1fr 36px 1fr 36px 1fr 36px 1fr',
                        }}
                        className="grid items-center"
                      >
                        {row.map((node, posInRow) => {
                          const gridCol = isReversed
                            ? FLOW_COLS - 1 - posInRow
                            : posInRow;
                          const nodeCssCol = gridCol * 2 + 1;

                          const isDimmed =
                            activeFilter !== 'all' &&
                            node.status !== activeFilter;
                          const isSelected = selectedId === node.id;
                          const isHovered = hoveredId === node.id;
                          const meta = STATUS_META[node.status];

                          const hasNextInRow = posInRow < row.length - 1;
                          const arrowCssCol = isReversed
                            ? nodeCssCol - 1
                            : nodeCssCol + 1;

                          return (
                            <React.Fragment key={node.id}>
                              <button
                                ref={(el) => {
                                  nodeRefs.current[node.id] = el;
                                }}
                                type="button"
                                style={{gridColumn: nodeCssCol, gridRow: 1}}
                                onMouseEnter={() => setHoveredId(node.id)}
                                onMouseLeave={() => setHoveredId(null)}
                                onClick={() => setSelectedId(node.id)}
                                className={`group flex h-24 cursor-pointer flex-col justify-between border bg-[var(--kb-surface)] p-4 text-left transition duration-150 ${
                                  isSelected || isHovered
                                    ? 'border-[var(--kb-accent)] ring-1 ring-[var(--kb-accent)]'
                                    : meta.nodeBorder
                                } ${isDimmed ? 'opacity-30' : 'opacity-100'}`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className={`border px-1.5 py-0.5 font-mono text-[10px] uppercase ${meta.badgeClass}`}
                                  >
                                    {meta.short}
                                  </span>
                                  <span className="font-mono text-[10px] text-[var(--kb-muted)]">
                                    #{rowIndex * FLOW_COLS + posInRow + 1}
                                  </span>
                                </div>

                                <span className="font-sans text-base font-semibold text-[var(--kb-text)] transition group-hover:text-[var(--kb-accent)]">
                                  {node.name}
                                </span>
                              </button>

                              {hasNextInRow && (
                                <div
                                  aria-hidden="true"
                                  style={{gridColumn: arrowCssCol, gridRow: 1}}
                                  className="flex items-center justify-center font-mono text-base text-[var(--kb-muted)]"
                                >
                                  {isReversed ? '←' : '→'}
                                </div>
                              )}
                            </React.Fragment>
                          );
                        })}
                      </div>

                      {hasNextRow && (
                        <div
                          aria-hidden="true"
                          style={{
                            gridTemplateColumns:
                              '1fr 36px 1fr 36px 1fr 36px 1fr',
                          }}
                          className="grid"
                        >
                          <div
                            style={{gridColumn: isReversed ? 1 : 7}}
                            className="flex h-7 items-center justify-center font-mono text-base text-[var(--kb-muted)]"
                          >
                            ↓
                          </div>
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Мобильная/планшетная версия схемы */}
              <div className="flex flex-col gap-2 lg:hidden">
                {allNodes.map((node, idx) => {
                  const isDimmed =
                    activeFilter !== 'all' && node.status !== activeFilter;
                  const isSelected = selectedId === node.id;
                  const meta = STATUS_META[node.status];

                  return (
                    <React.Fragment key={node.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(node.id)}
                        className={`flex cursor-pointer items-center justify-between border bg-[var(--kb-surface)] px-4 py-3 text-left transition ${
                          isSelected
                            ? 'border-[var(--kb-accent)]'
                            : meta.nodeBorder
                        } ${isDimmed ? 'opacity-30' : 'opacity-100'}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-[var(--kb-muted)]">
                            #{idx + 1}
                          </span>
                          <span className="font-sans text-sm font-semibold text-[var(--kb-text)]">
                            {node.name}
                          </span>
                        </div>
                        <span
                          className={`border px-2 py-0.5 font-mono text-[10px] uppercase ${meta.badgeClass}`}
                        >
                          {meta.short}
                        </span>
                      </button>
                      {idx < allNodes.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="flex justify-center font-mono text-xs text-[var(--kb-muted)]"
                        >
                          ↓
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {selectedNode && (
              <div className="mt-5 flex flex-col justify-between gap-4 border border-[var(--kb-grid-strong)] bg-[var(--kb-surface)] p-4 sm:flex-row sm:items-center sm:px-6">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-sans text-base font-semibold text-[var(--kb-text)]">
                      {selectedNode.name}
                    </span>
                    <span
                      className={`border px-2 py-0.5 font-mono text-[10px] uppercase ${
                        STATUS_META[selectedNode.status].badgeClass
                      }`}
                    >
                      {STATUS_META[selectedNode.status].label}
                    </span>
                  </div>
                  <p className="font-sans text-sm text-[var(--kb-muted)]">
                    {selectedNode.description}
                  </p>
                </div>

                {selectedNode.href ? (
                  <Link
                    to={selectedNode.href}
                    className="kb-btn-primary shrink-0"
                  >
                    <span>Открыть раздел</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <span className="shrink-0 font-mono text-xs text-[var(--kb-muted)]">
                    Раздел готовится к публикации
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="mt-6">{renderProposeButton('w-full')}</div>
        </>
      )}
    </section>
  );
}