'use client';

import Link from 'next/link';
import { Hotel, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Hotel className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold text-white">HotelBook</span>
            </div>
            <p className="text-sm">
              全球精选酒店预订平台，为您的每一次旅程提供完美住宿体验。
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">关于我们</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">公司介绍</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">加入我们</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">新闻中心</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">投资者关系</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">帮助中心</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">预订指南</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">取消政策</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">支付方式</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">联系我们</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">合作伙伴</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">酒店入驻</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">代理商合作</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">企业差旅</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">联盟营销</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>© 2024 HotelBook. 保留所有权利。</p>
          <div className="flex justify-center space-x-4 mt-2">
            <Link href="#" className="hover:text-white transition-colors">隐私政策</Link>
            <Link href="#" className="hover:text-white transition-colors">服务条款</Link>
            <Link href="#" className="hover:text-white transition-colors">Cookie 政策</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
