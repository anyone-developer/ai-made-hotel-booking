'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft, Star, MapPin, Wifi, Waves, Dumbbell, 
  Car, Coffee, Utensils, Sparkles, ChevronLeft, ChevronRight,
  Users, Calendar, Check
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Hotel, RoomType } from '@/types/hotel';
import { getHotelById } from '@/lib/api';

export default function HotelDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedRoom, setSelectedRoom] = useState<RoomType | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);

  useEffect(() => {
    const fetchHotel = async () => {
      if (params.id) {
        const data = await getHotelById(params.id as string);
        setHotel(data);
        if (data?.roomTypes?.length) {
          setSelectedRoom(data.roomTypes[0]);
        }
      }
      setLoading(false);
    };
    fetchHotel();
  }, [params.id]);

  const getAmenityIcon = (amenity: string) => {
    const icons: Record<string, any> = {
      '免费WiFi': Wifi,
      '游泳池': Waves,
      '健身房': Dumbbell,
      '停车场': Car,
      '咖啡厅': Coffee,
      '餐厅': Utensils,
      '水疗': Sparkles,
    };
    return icons[amenity] || Check;
  };

  const nextImage = () => {
    if (hotel) {
      setCurrentImageIndex((prev) => (prev + 1) % hotel.images.length);
    }
  };

  const prevImage = () => {
    if (hotel) {
      setCurrentImageIndex((prev) => (prev - 1 + hotel.images.length) % hotel.images.length);
    }
  };

  const calculateNights = () => {
    if (checkIn && checkOut) {
      const start = new Date(checkIn);
      const end = new Date(checkOut);
      const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
      return diff > 0 ? diff : 0;
    }
    return 1;
  };

  const handleBooking = () => {
    if (!selectedRoom) return;
    
    const nights = calculateNights();
    const totalPrice = selectedRoom.price * nights;
    
    const bookingParams = new URLSearchParams({
      hotelId: hotel!.id,
      roomId: selectedRoom.id,
      hotelName: hotel!.name,
      roomName: selectedRoom.name,
      checkIn: checkIn || new Date().toISOString().split('T')[0],
      checkOut: checkOut || new Date(Date.now() + 86400000).toISOString().split('T')[0],
      guests: guests.toString(),
      nights: nights.toString(),
      pricePerNight: selectedRoom.price.toString(),
      totalPrice: totalPrice.toString(),
    });
    
    router.push(`/booking/payment?${bookingParams.toString()}`);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-4" />
            <div className="h-96 bg-gray-200 rounded-xl mb-8" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                <div className="h-8 bg-gray-200 rounded w-3/4" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
                <div className="h-32 bg-gray-200 rounded" />
              </div>
              <div className="h-64 bg-gray-200 rounded-xl" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!hotel) {
    return (
      <main className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">酒店未找到</h1>
          <Link href="/" className="text-blue-600 hover:underline">
            返回首页
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Back button */}
        <Link href="/" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6">
          <ArrowLeft className="h-5 w-5 mr-2" />
          返回酒店列表
        </Link>

        {/* Image Gallery */}
        <div className="relative h-96 md:h-[500px] rounded-xl overflow-hidden mb-8">
          <img
            src={hotel.images[currentImageIndex]}
            alt={hotel.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white transition-colors"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white transition-colors"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
            {hotel.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Hotel Info */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{hotel.name}</h1>
                  <div className="flex items-center text-gray-500">
                    <MapPin className="h-5 w-5 mr-1" />
                    <span>{hotel.city} · {hotel.address}</span>
                  </div>
                </div>
                <div className="flex items-center bg-blue-50 px-3 py-2 rounded-lg">
                  <Star className="h-5 w-5 text-yellow-400 fill-yellow-400 mr-1" />
                  <span className="font-bold text-lg">{hotel.rating}</span>
                  <span className="text-gray-500 text-sm ml-1">({hotel.reviewCount})</span>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6">{hotel.description}</p>
              
              <h3 className="font-semibold text-lg mb-3">酒店设施</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {hotel.amenities.map((amenity) => {
                  const Icon = getAmenityIcon(amenity);
                  return (
                    <div key={amenity} className="flex items-center text-gray-600">
                      <Icon className="h-5 w-5 mr-2 text-blue-500" />
                      <span className="text-sm">{amenity}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Room Types */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-semibold text-xl mb-4">选择房型</h3>
              <div className="space-y-4">
                {hotel.roomTypes.map((room) => (
                  <div
                    key={room.id}
                    onClick={() => setSelectedRoom(room)}
                    className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                      selectedRoom?.id === room.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-lg">{room.name}</h4>
                        <p className="text-gray-500 text-sm mt-1">{room.description}</p>
                        <div className="flex items-center text-gray-500 text-sm mt-2">
                          <Users className="h-4 w-4 mr-1" />
                          <span>最多 {room.capacity} 人</span>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {room.amenities.map((a) => (
                            <span key={a} className="text-xs bg-gray-100 px-2 py-1 rounded">
                              {a}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-bold text-blue-600">¥{room.price}</span>
                        <span className="text-gray-500 text-sm block">/晚</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              <h3 className="font-semibold text-xl mb-4">预订信息</h3>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <Calendar className="inline h-4 w-4 mr-1" />
                    入住日期
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <Calendar className="inline h-4 w-4 mr-1" />
                    退房日期
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <Users className="inline h-4 w-4 mr-1" />
                    入住人数
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>{n} 人</option>
                    ))}
                  </select>
                </div>
              </div>

              {selectedRoom && (
                <div className="border-t pt-4 mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">房型</span>
                    <span className="font-medium">{selectedRoom.name}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">房价</span>
                    <span>¥{selectedRoom.price} × {calculateNights()} 晚</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t">
                    <span>总价</span>
                    <span className="text-blue-600">¥{selectedRoom.price * calculateNights()}</span>
                  </div>
                </div>
              )}

              <button
                onClick={handleBooking}
                disabled={!selectedRoom}
                className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                立即预订
              </button>
              
              <p className="text-xs text-gray-500 text-center mt-4">
                确认预订即表示您同意我们的服务条款和取消政策
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </main>
  );
}
