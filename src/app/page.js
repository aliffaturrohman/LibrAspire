'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CategoriesSection from '@/components/CategoriesSection';
import PopularBookSection from '@/components/PopularBookSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import StatisticSection from '@/components/StatisticSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  return (
    <>
      <Header />
      <main>
        <HeroSection searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <CategoriesSection selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
        <PopularBookSection searchTerm={searchTerm} selectedCategory={selectedCategory} />
        <HowItWorksSection />
        <StatisticSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}