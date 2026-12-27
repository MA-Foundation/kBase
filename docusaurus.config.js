import fs from 'node:fs';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import {themes as prismThemes} from 'prism-react-renderer';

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

const changelogJson = JSON.parse(
  fs.readFileSync(new URL('./static/data/changelog.json', import.meta.url), 'utf8')
);
const changelogReleases = (
  Array.isArray(changelogJson.releases) ? [...changelogJson.releases] : []
).sort(compareVersionsDesc);
const latestReleaseVersion = changelogReleases[0]?.version || '0.1.0';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'MAF™ kBase',
  tagline: 'Твой умный проводник в мир технологий',

  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        type: 'image/x-icon',
        href: '/img/favicon_light.ico',
        media: '(prefers-color-scheme: light)',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        type: 'image/x-icon',
        href: '/img/favicon_dark.ico',
        media: '(prefers-color-scheme: dark)',
      },
    },
  ],

  clientModules: ['./src/clientModules/adaptiveFavicon.js'],

  url: 'https://k-base.maf.us.ci',
  baseUrl: '/',
  trailingSlash: true, // Рекомендуется явно задавать для Cloudflare Pages

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  // Локализация RU / EN
  i18n: {
    defaultLocale: 'ru',
    locales: ['ru'],
    localeConfigs: {
      ru: {label: 'Русский', htmlLang: 'ru-RU'},
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.js',
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
          lastVersion: 'current',
          versions: {
            current: {
              label: latestReleaseVersion,
            },
          },
        },
        blog: {
          routeBasePath: 'news',
          blogTitle: 'Новости',
          blogDescription: 'Новости и обновления базы знаний MAF™ kBase',
          blogSidebarTitle: 'Последние новости',
          showReadingTime: false,
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },
        pages: {
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  plugins: [
    './src/plugins/tailwind-plugin.js',
    './src/plugins/latest-news-plugin.js',
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['ru', 'en'],
        docsRouteBasePath: '/docs',
        blogRouteBasePath: '/news',
        highlightSearchTermsOnTargetPage: true,
      },
    ],
  ],

  themeConfig: {
    docs: {
      sidebar: {
        hideable: true, // Кнопка «Свернуть/развернуть» внизу панели
        autoCollapseCategories: true, // Автосворачивание соседних категорий
      },
    },
    
    // 3 режима темы: Светлая / Системная / Тёмная
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },

    navbar: {
      title: 'MAF™ kBase',
      logo: {
        alt: 'MAF™ kBase',
        src: 'img/Logo_Light.svg',
        srcDark: 'img/Logo_Dark.svg',
      },
      items: [
        {to: '/news', label: 'Новости', position: 'left'},
        {to: '/languages', label: 'Языки', position: 'left'},
        {to: '/techs', label: 'Технологии', position: 'left'},
        {to: '/tools', label: 'Инструменты', position: 'left'},
        {to: '/apps', label: 'Программы и игры', position: 'left'},
        {to: '/about', label: 'О проекте', position: 'left'},
        {
          type: 'dropdown',
          label: `v${latestReleaseVersion}`,
          position: 'right',
          items: changelogReleases.map((rel, idx) => ({
            label: idx === 0 ? `v${rel.version} (текущая)` : `v${rel.version}`,
            to: `/changelog#v${rel.version}`,
            activeBaseRegex: '^$',
          })),
        },
      ],
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.oneDark,
      additionalLanguages: ['python', 'c', 'cpp', 'java', 'lua', 'latex', 'bash'],
    },
  },
};

export default config;