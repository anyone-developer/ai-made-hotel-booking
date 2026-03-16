'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import SearchBar from '@/components/SearchBar';
import HotelList from '@/components/HotelList';
import FeaturedCities from '@/components/FeaturedCities';
import Footer from '@/components/Footer';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState<string>('');

  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SearchBar 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCity={selectedCity}
          onCityChange={setSelectedCity}
        />
        <FeaturedCities onCitySelect={setSelectedCity} />
        <HotelList searchQuery={searchQuery} selectedCity={selectedCity} />
      </div>
      <Footer />
    </main>
  );
}
