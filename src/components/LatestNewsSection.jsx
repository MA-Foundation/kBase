import React from 'react';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';

const MAX_LIST_POSTS = 5; // 1 важная + 2 боковые + 5 в списке = 8 новостей максимум

function formatNewsDate(dateString) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function NewsListRow({post}) {
  return (
    <Link
      to={post.permalink}
      className="kb-card-link group flex items-center justify-between gap-4 px-4 py-3.5 transition hover:bg-[var(--kb-surface-muted)]/60 sm:px-6 sm:py-4"
    >
      <span className="min-w-0 truncate text-sm font-medium text-[var(--kb-text)] transition group-hover:text-[var(--kb-accent)]">
        {post.title}
      </span>
      <time
        dateTime={post.date}
        className="shrink-0 font-mono text-[11px] text-[var(--kb-muted)] sm:text-xs"
      >
        {formatNewsDate(post.date)}
      </time>
    </Link>
  );
}

export default function LatestNewsSection() {
  const pluginData = usePluginData('knowbook-latest-news-plugin');
  const posts = pluginData?.posts || [];

  const hasBentoLayout = posts.length >= 5;

  let featuredPost = null;
  let sidePosts = [];
  let listPosts = posts;

  if (hasBentoLayout) {
    featuredPost = posts.find((p) => p.featured) || posts[0];
    const remaining = posts.filter((p) => p.uid !== featuredPost.uid);
    sidePosts = remaining.slice(0, 2);
    listPosts = remaining.slice(2, 2 + MAX_LIST_POSTS);
  }

  return (
    <section className="border-b border-[var(--kb-grid)] bg-[var(--kb-surface)] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
      <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[var(--kb-grid)] pb-5 sm:mb-10 sm:flex-row sm:items-end sm:pb-6">
        <div>
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[var(--kb-accent)]">
            02 // Журнал изменений
          </p>
          <div className="mt-2">
            <h2 className="kb-section-title">Свежие новости базы</h2>
          </div>
        </div>

        <span className="font-mono text-xs text-[var(--kb-muted)]">
          [ ВСЕГО ПУБЛИКАЦИЙ: {posts.length} ]
        </span>
      </div>

      {posts.length === 0 ? (
        <div className="border border-dashed border-[var(--kb-grid-strong)] bg-[var(--kb-bg)] px-6 py-12 text-center font-mono text-xs text-[var(--kb-muted)]">
          Пока нет опубликованных новостей. Добавь первый Markdown-файл в папку blog/.
        </div>
      ) : !hasBentoLayout ? (
        <div className="divide-y divide-[var(--kb-grid)] border border-[var(--kb-grid)] bg-[var(--kb-bg)]/50">
          {posts.map((post) => (
            <NewsListRow key={post.uid} post={post} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <Link
              to={featuredPost.permalink}
              className="kb-card-link group flex min-h-[200px] flex-col justify-between border border-[var(--kb-grid)] bg-[var(--kb-bg)]/55 p-5 transition hover:border-[var(--kb-accent)] sm:min-h-[250px] sm:p-7 lg:col-span-7"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="border border-[var(--kb-accent)] bg-[var(--kb-accent)]/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[var(--kb-accent)]">
                  Важное
                </span>
                <time
                  dateTime={featuredPost.date}
                  className="font-mono text-xs text-[var(--kb-muted)]"
                >
                  {formatNewsDate(featuredPost.date)}
                </time>
              </div>

              <h3 className="m-0 mt-6 font-sans text-xl font-semibold leading-snug tracking-tight text-[var(--kb-text)] transition group-hover:text-[var(--kb-accent)] sm:mt-8 sm:text-2xl lg:text-3xl">
                {featuredPost.title}
              </h3>
            </Link>

            <div className="flex flex-col gap-4 lg:col-span-5">
              {sidePosts.map((post) => (
                <Link
                  key={post.uid}
                  to={post.permalink}
                  className="kb-card-link group flex flex-1 items-center justify-between gap-4 border border-[var(--kb-grid)] bg-[var(--kb-bg)]/55 px-5 py-4 transition hover:border-[var(--kb-accent)] sm:px-6 sm:py-5"
                >
                  <span className="text-sm font-medium leading-snug text-[var(--kb-text)] transition group-hover:text-[var(--kb-accent)] sm:text-base">
                    {post.title}
                  </span>
                  <time
                    dateTime={post.date}
                    className="shrink-0 font-mono text-[11px] text-[var(--kb-muted)] sm:text-xs"
                  >
                    {formatNewsDate(post.date)}
                  </time>
                </Link>
              ))}
            </div>
          </div>

          {listPosts.length > 0 && (
            <div className="divide-y divide-[var(--kb-grid)] border border-[var(--kb-grid)] bg-[var(--kb-bg)]/55">
              {listPosts.map((post) => (
                <NewsListRow key={post.uid} post={post} />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}