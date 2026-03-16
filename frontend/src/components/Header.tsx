'use client';

import Link from 'next/link';
import { Hotel, Menu, X, User } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <Hotel className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">HotelBook</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">
              首页
            </Link>
            <Link href="/hotels" className="text-gray-700 hover:text-blue-600 transition-colors">
              浏览酒店
            </Link>
            <Link href="/bookings" className="text-gray-700 hover:text-blue-600 transition-colors">
              我的预订
            </Link>
            <button className="flex items-center space-x-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              <User className="h-4 w-4" />
              <span>登录</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link href="/" className="text-gray-700 hover:text-blue-600">
                首页
              </Link>
              <Link href="/hotels" className="text-gray-700 hover:text-blue-600">
                浏览酒店
              </Link>
              <Link href="/bookings" className="text-gray-700 hover:text-blue-600">
                我的预订
              </Link>
              <button className="flex items-center justify-center space-x-1 bg-blue-600 text-white px-4 py-2 rounded-lg">
                <User className="h-4 w-4" />
                <span>登录</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
