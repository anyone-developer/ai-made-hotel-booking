'use client';

import { cities } from '@/lib/mock-data';

interface FeaturedCitiesProps {
  onCitySelect: (city: string) => void;
}

const cityImages: Record<string, string> = {
  '上海': 'https://images.unsplash.com/photo-1538428494232-9c0d8a3ab403?w=400',
  '北京': 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=400',
  '三亚': 'https://images.unsplash.com/photo-1537956965359-7573183d8f53?w=400',
  '成都': 'https://images.unsplash.com/photo-1590736704728-f4730bb30770?w=400',
  '杭州': 'https://images.unsplash.com/photo-1567001079521-630ff5a9e7d8?w=400',
  '香港': 'https://images.unsplash.com/photo-1536599018102-9f803c140fc1?w=400',
};

export default function FeaturedCities({ onCitySelect }: FeaturedCitiesProps) {
  const featuredCities = cities.slice(0, 6);

  return (
    <section className="py-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">热门目的地</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {featuredCities.map((city) => (
          <button
            key={city}
            onClick={() => onCitySelect(city)}
            className="group relative h-40 rounded-xl overflow-hidden"
          >
            <img
              src={cityImages[city] || 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400'}
              alt={city}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-white font-semibold text-lg">{city}</h3>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
