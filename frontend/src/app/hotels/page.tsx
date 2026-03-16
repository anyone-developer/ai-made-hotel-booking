'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import HotelList from '@/components/HotelList';
import Footer from '@/components/Footer';

export default function HotelsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="bg-blue-600 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-white text-center mb-8">
            浏览所有酒店
          </h1>
          <SearchBar 
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCity={selectedCity}
            onCityChange={setSelectedCity}
          />
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HotelList searchQuery={searchQuery} selectedCity={selectedCity} />
      </div>
      
      <Footer />
    </main>
  );
}
