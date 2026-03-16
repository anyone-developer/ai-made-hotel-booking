'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Star, MapPin, Wifi, Waves, Dumbbell } from 'lucide-react';
import { Hotel } from '@/types/hotel';
import { getHotels, searchHotels } from '@/lib/api';

interface HotelListProps {
  searchQuery: string;
  selectedCity: string;
}

export default function HotelList({ searchQuery, selectedCity }: HotelListProps) {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHotels = async () => {
      setLoading(true);
      try {
        let data: Hotel[];
        if (searchQuery) {
          data = await searchHotels(searchQuery);
        } else {
          data = await getHotels({ city: selectedCity || undefined });
        }
        setHotels(data);
      } catch (error) {
        console.error('Failed to fetch hotels:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, [searchQuery, selectedCity]);

  if (loading) {
    return (
      <section className="py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">精选酒店</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse">
              <div className="h-48 bg-gray-200" />
              <div className="p-4">
                <div className="h-6 bg-gray-200 rounded mb-2" />
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-4" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="py-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          {selectedCity ? `${selectedCity}的酒店` : '精选酒店'}
        </h2>
        <span className="text-gray-500">{hotels.length} 家酒店</span>
      </div>
      
      {hotels.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">没有找到匹配的酒店</p>
          <p className="text-gray-400 mt-2">请尝试其他搜索条件</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hotels.map((hotel) => (
            <Link
              key={hotel.id}
              href={`/hotels/${hotel.id}`}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={hotel.images[0]}
                  alt={hotel.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-lg shadow">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                    <span className="ml-1 text-sm font-medium">{hotel.rating}</span>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                  {hotel.name}
                </h3>
                <div className="flex items-center text-gray-500 text-sm mb-3">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>{hotel.city} · {hotel.address}</span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  {hotel.amenities.includes('免费WiFi') && (
                    <span className="flex items-center text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      <Wifi className="h-3 w-3 mr-1" /> WiFi
                    </span>
                  )}
                  {hotel.amenities.includes('游泳池') && (
                    <span className="flex items-center text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      <Waves className="h-3 w-3 mr-1" /> 泳池
                    </span>
                  )}
                  {hotel.amenities.includes('健身房') && (
                    <span className="flex items-center text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      <Dumbbell className="h-3 w-3 mr-1" /> 健身
                    </span>
                  )}
                </div>
                <div className="flex justify-between items-center pt-3 border-t">
                  <div className="text-sm text-gray-500">
                    {hotel.reviewCount} 条评价
                  </div>
                  <div className="text-right">
                    <span className="text-blue-600 font-bold text-lg">
                      ¥{hotel.pricePerNight}
                    </span>
                    <span className="text-gray-500 text-sm"> /晚</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
