import React from 'react';
import Layout from '@theme/Layout';
import RoadmapSection from '../components/RoadmapSection';

export default function RoadmapPage() {
  return (
    <Layout
      title="Дорожная карта — MAF™ kBase"
      description="План развития, текущие задачи и будущие разделы базы знаний MAF™ kBase"
    >
      <main className="kb-home flex w-full flex-1 flex-col">
        <RoadmapSection unbounded />
      </main>
    </Layout>
  );
}