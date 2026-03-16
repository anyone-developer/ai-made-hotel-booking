'use client';

import { Search, MapPin, Calendar, Users } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div 
        className="absolute inset-0 bg-black opacity-40"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay'
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            发现您的理想住宿
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            全球精选酒店，为您打造完美旅程
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <MapPin className="h-4 w-4 mr-2" />
              <span>500+ 城市</span>
            </div>
            <div className="flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <Calendar className="h-4 w-4 mr-2" />
              <span>灵活预订</span>
            </div>
            <div className="flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <Users className="h-4 w-4 mr-2" />
              <span>最佳价格保证</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
