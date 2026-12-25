import React from 'react';
import Layout from '@theme/Layout';
import HeroSection from '../components/HeroSection';
import QuickAccessSection from '../components/QuickAccessSection';
import LatestNewsSection from '../components/LatestNewsSection';
import ToolsSection from '../components/ToolsSection';
import RoadmapSection from '../components/RoadmapSection';
import StatsSection from '../components/StatsSection';

export default function Home() {
  return (
    <Layout
      title="MAF™ kBase — база знаний по языкам и технологиям"
      description="Твой умный проводник в мир технологий"
    >
      <main className="kb-home w-full">
        <HeroSection />
        <QuickAccessSection />
        <LatestNewsSection />
        <ToolsSection />
        <RoadmapSection />
        <StatsSection />
      </main>
    </Layout>
  );
}