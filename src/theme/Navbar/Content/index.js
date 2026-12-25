import React from 'react';
import {useThemeConfig, ErrorCauseBoundary} from '@docusaurus/theme-common';
import {
  splitNavbarItems,
  useNavbarMobileSidebar,
} from '@docusaurus/theme-common/internal';
import NavbarItem from '@theme/NavbarItem';
import NavbarColorModeToggle from '@theme/Navbar/ColorModeToggle';
import SearchBar from '@theme/SearchBar';
import NavbarMobileSidebarToggle from '@theme/Navbar/MobileSidebar/Toggle';
import NavbarLogo from '@theme/Navbar/Logo';

const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/MA-Foundation/kBase',
    iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/github.svg',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    href: 'https://t.me/+XAuugfpB75djODJi',
    iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/telegram.svg',
  },
];

function useNavbarItems() {
  return useThemeConfig().navbar.items;
}

function NavbarItems({items}) {
  return (
    <>
      {items.map((item, i) => (
        <ErrorCauseBoundary
          key={i}
          onError={(error) =>
            new Error(
              `A theme navbar item failed to render. Please double-check the following navbar item (themeConfig.navbar.items) of your Docusaurus config: ${JSON.stringify(
                item,
                null,
                2
              )}`,
              {cause: error}
            )
          }
        >
          <NavbarItem {...item} />
        </ErrorCauseBoundary>
      ))}
    </>
  );
}

function RemoteIcon({src}) {
  return (
    <span
      aria-hidden="true"
      style={{
        maskImage: `url("${src}")`,
        WebkitMaskImage: `url("${src}")`,
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
      }}
      className="block h-[18px] w-[18px] bg-current"
    />
  );
}

export default function NavbarContent() {
  const mobileSidebar = useNavbarMobileSidebar();
  const items = useNavbarItems();
  const [leftItems, rightItems] = splitNavbarItems(items);

  return (
    <div className="navbar__inner kb-navbar-inner">
      {/* Левая колонка: кнопка мобильного меню + квадратный SVG логотип + MAF™ kBase */}
      <div className="kb-navbar-left">
        {!mobileSidebar.disabled && <NavbarMobileSidebarToggle />}
        <NavbarLogo />
      </div>

      {/* Центральная колонка: пункты меню строго по центру всей шапки */}
      <div className="kb-navbar-center">
        <NavbarItems items={leftItems} />
      </div>

      {/* Правая колонка: Поиск -> Версия -> Тема -> GitHub -> Telegram */}
      <div className="kb-navbar-right">
        <SearchBar />
        <NavbarItems items={rightItems} />
        <NavbarColorModeToggle />

        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.label}
            className="kb-navbar-icon-btn hidden sm:inline-flex"
          >
            <RemoteIcon src={item.iconUrl} />
          </a>
        ))}
      </div>
    </div>
  );
}