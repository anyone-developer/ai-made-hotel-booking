'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calendar, MapPin, Users, Clock, CheckCircle, XCircle } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// Mock booking data
const mockBookings = [
  {
    id: 'HB12345678',
    hotelName: '上海外滩华尔道夫酒店',
    hotelCity: '上海',
    roomName: '江景套房',
    checkIn: '2024-04-15',
    checkOut: '2024-04-18',
    guests: 2,
    totalPrice: 14664,
    status: 'confirmed' as const,
    createdAt: '2024-03-10'
  },
  {
    id: 'HB87654321',
    hotelName: '三亚亚龙湾丽思卡尔顿',
    hotelCity: '三亚',
    roomName: '海景客房',
    checkIn: '2024-05-01',
    checkOut: '2024-05-05',
    guests: 2,
    totalPrice: 8752,
    status: 'pending' as const,
    createdAt: '2024-03-12'
  }
];

export default function BookingsPage() {
  const [bookings] = useState(mockBookings);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return (
          <span className="flex items-center text-green-600 bg-green-50 px-3 py-1 rounded-full text-sm">
            <CheckCircle className="h-4 w-4 mr-1" />
            已确认
          </span>
        );
      case 'pending':
        return (
          <span className="flex items-center text-yellow-600 bg-yellow-50 px-3 py-1 rounded-full text-sm">
            <Clock className="h-4 w-4 mr-1" />
            待确认
          </span>
        );
      case 'cancelled':
        return (
          <span className="flex items-center text-red-600 bg-red-50 px-3 py-1 rounded-full text-sm">
            <XCircle className="h-4 w-4 mr-1" />
            已取消
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">我的预订</h1>
        
        {bookings.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Calendar className="h-10 w-10 text-gray-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">暂无预订记录</h2>
            <p className="text-gray-500 mb-6">开始探索，预订您的第一次旅程吧！</p>
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              浏览酒店
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h2 className="text-xl font-semibold text-gray-900">
                          {booking.hotelName}
                        </h2>
                        {getStatusBadge(booking.status)}
                      </div>
                      <div className="flex items-center text-gray-500">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{booking.hotelCity}</span>
                      </div>
                    </div>
                    <div className="mt-4 md:mt-0 text-right">
                      <p className="text-sm text-gray-500">预订编号</p>
                      <p className="font-mono font-medium">{booking.id}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-4 border-t border-b">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">房型</p>
                      <p className="font-medium">{booking.roomName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">入住日期</p>
                      <p className="font-medium flex items-center">
                        <Calendar className="h-4 w-4 mr-1 text-gray-400" />
                        {booking.checkIn}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">退房日期</p>
                      <p className="font-medium flex items-center">
                        <Calendar className="h-4 w-4 mr-1 text-gray-400" />
                        {booking.checkOut}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">入住人数</p>
                      <p className="font-medium flex items-center">
                        <Users className="h-4 w-4 mr-1 text-gray-400" />
                        {booking.guests} 人
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-4">
                    <div>
                      <p className="text-sm text-gray-500">预订时间: {booking.createdAt}</p>
                    </div>
                    <div className="mt-4 sm:mt-0 flex items-center gap-4">
                      <p className="text-lg">
                        总价: <span className="font-bold text-blue-600">¥{booking.totalPrice}</span>
                      </p>
                      <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                        查看详情
                      </button>
                      {booking.status !== 'cancelled' && (
                        <button className="px-4 py-2 border border-red-300 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors">
                          取消预订
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <Footer />
    </main>
  );
}
