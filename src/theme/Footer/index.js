import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import BackToTopButton from '../../components/BackToTopButton';
import {useHistory, useLocation} from '@docusaurus/router';
import {useLatestVersion} from '@docusaurus/plugin-content-docs/client';

const FOOTER_COLUMNS = [
  {
    title: 'База знаний',
    links: [
      {label: 'С чего начать?', to: '/docs/intro'},
      {label: 'Шпаргалки', to: '/docs/cheatsheets'},
      {label: 'Полезный инструментарий', to: '/tools'},
      {label: 'Случайная статья', isRandomDoc: true},
    ],
  },
  {
    title: 'Проект',
    links: [
      {label: 'О проекте', to: '/about'},
      {label: 'Дорожная карта', to: '/roadmap'},
      {label: 'История обновлений', to: '/changelog'},
      {label: 'Лицензия', to: '/license'},
    ],
  },
  {
    title: 'Сообщество',
    links: [
      {label: 'GitHub', href: 'https://github.com/MA-Foundation/kBase'},
      {
        label: 'Предложить тему',
        href: 'https://github.com/MA-Foundation/kBase/issues/new',
      },
      {
        label: 'Сообщить об ошибке',
        href: 'https://github.com/MA-Foundation/kBase/issues/new',
      },
      {label: 'Правила', to: '/rules'},
    ],
  },
];

function RandomDocLink({label}) {
  const history = useHistory();
  const location = useLocation();
  const latestVersion = useLatestVersion();

  const handleClick = () => {
    const docs = latestVersion?.docs || [];
    if (docs.length === 0) {
      history.push('/docs/intro/');
      return;
    }

    const currentPath = location.pathname.replace(/\/+$/, '');
    const candidates = docs.filter(
      (doc) => doc.path.replace(/\/+$/, '') !== currentPath
    );
    const pool = candidates.length > 0 ? candidates : docs;
    const randomDoc = pool[Math.floor(Math.random() * pool.length)];

    history.push(randomDoc.path);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="cursor-pointer border-0 bg-transparent p-0 text-left font-sans text-sm text-inherit transition"
    >
      {label}
    </button>
  );
}

function FooterLink({item}) {
  if (item.href) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 font-sans text-sm"
      >
        <span>{item.label}</span>
        <span aria-hidden="true" className="font-mono text-[11px] opacity-65">
          ↗
        </span>
      </a>
    );
  }
  
  if (item.isRandomDoc) {
    return <RandomDocLink label={item.label} />;
  }

  return (
    <Link to={item.to} className="font-sans text-sm">
      {item.label}
    </Link>
  );
}

export default function Footer() {
  const logoUrl = useBaseUrl('/img/Logo_Footer.svg');

  return (
    <>
      <footer className="kb-footer w-full">
        {/* Внутренний каркас строго 1500px */}
        <div className="mx-auto max-w-[1500px] border-white/15 min-[1520px]:border-x">
          {/* Верхняя часть: 3 колонки слева + бренд и копирайт справа */}
          <div className="flex flex-col justify-between gap-12 px-4 pt-12 pb-10 sm:px-6 sm:pt-14 lg:flex-row lg:items-start lg:px-10">
            {/* 3 колонки ссылок слева */}
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-12 lg:gap-16">
              {FOOTER_COLUMNS.map((column) => (
                <div key={column.title} className="flex flex-col gap-4">
                  <h3 className="font-serif text-base font-medium tracking-tight text-white">
                    {column.title}
                  </h3>

                  <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                    {column.links.map((item) => (
                      <li key={item.label} className="m-0">
                        <FooterLink item={item} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Лого, название и копирайт справа */}
            <div className="flex flex-col gap-3 lg:items-end lg:text-right">
              <Link
                to="/"
                className="kb-footer-brand inline-flex items-center gap-2.5"
              >
                <img
                  src={logoUrl}
                  alt="MAF™ kBase"
                  className="h-7 w-7 shrink-0 object-contain"
                />
                <span className="font-serif text-lg font-medium tracking-tight text-white">
                  MAF™ kBase
                </span>
              </Link>

              <p className="max-w-xs font-sans text-xs leading-relaxed text-white/75">
                Открытая база знаний по различным языкам программирования и технологиям.
              </p>

              <p className="font-mono text-xs leading-relaxed text-white/60">
                Copyright © 2026 MA™ Foundation. Все права защищены.
              </p>
            </div>
          </div>

          {/* Крупный водяной знак MAF™ kBase в самом низу */}
          <div className="overflow-hidden border-t border-white/10 px-4 pt-8 pb-3 text-center sm:px-6 lg:px-10">
            <span
              aria-hidden="true"
              className="kb-footer-watermark block w-full whitespace-nowrap"
            >
              MAF™ kBase
            </span>
          </div>
        </div>
      </footer>

      {/* Кнопка "Вверх" в правом нижнем углу */}
      <BackToTopButton />
    </>
  );
}