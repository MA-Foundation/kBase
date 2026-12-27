import React from 'react';
import Layout from '@theme/Layout';
import CatalogGrid from '../components/CatalogGrid';
import {TECHS} from '../data/catalog';

export default function TechsPage() {
  return (
    <Layout
      title="Технологии — MAF™ kBase"
      description="Список задокументированных технологий, инструментов и экосистем в базе знаний MAF™ kBase"
    >
      <main className="kb-home flex w-full flex-1 flex-col">
        <CatalogGrid
          eyebrow="// Каталог технологий"
          title="Технологии"
          countLabel="ЗАДОКУМЕНТИРОВАНО ТЕХНОЛОГИЙ"
          emptyMessage="Пока нет задокументированных технологий. Добавьте материалы в docs/ и включите нужные карточки в src/data/catalog.js."
          items={TECHS}
        />
      </main>
    </Layout>
  );
}