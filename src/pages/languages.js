import React from 'react';
import Layout from '@theme/Layout';
import CatalogGrid from '../components/CatalogGrid';
import {LANGUAGES} from '../data/catalog';

export default function LanguagesPage() {
  return (
    <Layout
      title="Языки — MAF™ kBase"
      description="Список задокументированных языков программирования и разметки в базе знаний MAF™ kBase"
    >
      <main className="kb-home flex w-full flex-1 flex-col">
        <CatalogGrid
          eyebrow="// Каталог языков"
          title="Языки программирования"
          countLabel="ЗАДОКУМЕНТИРОВАНО ЯЗЫКОВ"
          emptyMessage="Пока нет задокументированных языков. Добавь материалы в docs/ и включи нужные карточки в src/data/catalog.js."
          items={LANGUAGES}
        />
      </main>
    </Layout>
  );
}