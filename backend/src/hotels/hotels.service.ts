import { Injectable, NotFoundException } from '@nestjs/common';
import { Hotel, SearchFilters } from './hotel.interface';

@Injectable()
export class HotelsService {
  private hotels: Hotel[] = [
    {
      id: '1',
      name: '上海外滩华尔道夫酒店',
      description: '坐落在外滩核心地段，坐拥黄浦江美景，融合古典与现代设计，为您提供奢华住宿体验。酒店设有多个餐厅、水疗中心和健身设施。',
      address: '中山东一路2号',
      city: '上海',
      country: '中国',
      rating: 4.8,
      reviewCount: 2456,
      pricePerNight: 2888,
      currency: 'CNY',
      images: [
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800'
      ],
      amenities: ['免费WiFi', '游泳池', '健身房', '水疗中心', '餐厅', '酒吧', '商务中心', '停车场'],
      roomTypes: [
        { id: '1a', name: '豪华客房', description: '45平米，城市景观', price: 2888, capacity: 2, amenities: ['大床', '浴缸', '迷你吧'] },
        { id: '1b', name: '江景套房', description: '65平米，黄浦江景', price: 4888, capacity: 2, amenities: ['大床', '客厅', '江景阳台'] },
        { id: '1c', name: '总统套房', description: '150平米，360度全景', price: 18888, capacity: 4, amenities: ['主卧', '次卧', '会议室'] }
      ]
    },
    {
      id: '2',
      name: '北京王府井文华东方酒店',
      description: '位于北京最繁华的王府井商业区，步行可达故宫、天安门等著名景点。酒店以东方美学设计，提供无微不至的个性化服务。',
      address: '王府井大街269号',
      city: '北京',
      country: '中国',
      rating: 4.9,
      reviewCount: 1892,
      pricePerNight: 3288,
      currency: 'CNY',
      images: [
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
        'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800',
        'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800'
      ],
      amenities: ['免费WiFi', '室内泳池', '健身中心', '水疗', '米其林餐厅', '下午茶', '会议室', '礼宾服务'],
      roomTypes: [
        { id: '2a', name: '文华客房', description: '50平米，中式风格', price: 3288, capacity: 2, amenities: ['特大床', '步入式淋浴', 'Nespresso咖啡机'] },
        { id: '2b', name: '东方套房', description: '80平米，独立客厅', price: 5888, capacity: 2, amenities: ['卧室', '客厅', '餐厅'] },
        { id: '2c', name: '皇家套房', description: '200平米，古典中式', price: 28888, capacity: 4, amenities: ['双卧', '私人花园', '管家服务'] }
      ]
    },
    {
      id: '3',
      name: '三亚亚龙湾丽思卡尔顿',
      description: '坐落于亚龙湾国家旅游度假区，拥有私人沙滩和热带花园。每间客房均可饱览壮丽海景，是度假休闲的理想之选。',
      address: '亚龙湾国家旅游度假区',
      city: '三亚',
      country: '中国',
      rating: 4.7,
      reviewCount: 3241,
      pricePerNight: 2188,
      currency: 'CNY',
      images: [
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800'
      ],
      amenities: ['私人沙滩', '无边泳池', '水上运动', '儿童俱乐部', '水疗', '多个餐厅', '穿梭巴士', '潜水中心'],
      roomTypes: [
        { id: '3a', name: '海景客房', description: '55平米，一线海景', price: 2188, capacity: 2, amenities: ['阳台', '海景浴缸', '保险箱'] },
        { id: '3b', name: '泳池别墅', description: '120平米，私人泳池', price: 6888, capacity: 4, amenities: ['私人泳池', '花园', '管家'] },
        { id: '3c', name: '沙滩别墅', description: '200平米，直通沙滩', price: 15888, capacity: 6, amenities: ['多卧', '私人沙滩', 'BBQ'] }
      ]
    },
    {
      id: '4',
      name: '成都博舍酒店',
      description: '位于太古里商圈，将传统川西民居风格与现代设计完美融合。酒店由历史建筑改建，充满文化底蕴与艺术气息。',
      address: '笔帖式街81号',
      city: '成都',
      country: '中国',
      rating: 4.6,
      reviewCount: 1567,
      pricePerNight: 1688,
      currency: 'CNY',
      images: [
        'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
        'https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=800',
        'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800'
      ],
      amenities: ['免费WiFi', '屋顶泳池', '健身房', '图书馆', '茶室', '餐厅', '自行车租赁', '文化体验'],
      roomTypes: [
        { id: '4a', name: '庭院客房', description: '40平米，古典庭院', price: 1688, capacity: 2, amenities: ['庭院', '浴缸', '茶具'] },
        { id: '4b', name: '阁楼套房', description: '70平米，复式设计', price: 3288, capacity: 2, amenities: ['复式', '天窗', '书房'] },
        { id: '4c', name: '四合院', description: '独立院落，私密空间', price: 8888, capacity: 4, amenities: ['独院', '厨房', '花园'] }
      ]
    },
    {
      id: '5',
      name: '杭州法云安缦',
      description: '隐匿于西湖边的古村落中，由传统民居改建而成。在这里感受禅意生活，远离都市喧嚣，享受宁静与自然。',
      address: '西湖街道法云弄22号',
      city: '杭州',
      country: '中国',
      rating: 4.9,
      reviewCount: 987,
      pricePerNight: 5888,
      currency: 'CNY',
      images: [
        'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800',
        'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800',
        'https://images.unsplash.com/photo-1498503182468-3b51cbb6cb24?w=800'
      ],
      amenities: ['禅修中心', '水疗', '茶馆', '素食餐厅', '图书馆', '冥想室', '私人导游', '书法体验'],
      roomTypes: [
        { id: '5a', name: '村庄客房', description: '60平米，古朴典雅', price: 5888, capacity: 2, amenities: ['花园', '冥想角', '古董家具'] },
        { id: '5b', name: '茶园套房', description: '90平米，茶山景观', price: 8888, capacity: 2, amenities: ['茶室', '观景台', '私人花园'] },
        { id: '5c', name: '书院别墅', description: '180平米，独立院落', price: 18888, capacity: 4, amenities: ['多卧', '藏书阁', '琴室'] }
      ]
    },
    {
      id: '6',
      name: '香港半岛酒店',
      description: '拥有百年历史的传奇酒店，被誉为"远东贵妇"。坐拥维多利亚港海景，提供世界顶级的住宿与餐饮体验。',
      address: '梳士巴利道',
      city: '香港',
      country: '中国',
      rating: 4.8,
      reviewCount: 4521,
      pricePerNight: 4288,
      currency: 'CNY',
      images: [
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
        'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800'
      ],
      amenities: ['直升机服务', '劳斯莱斯接送', '下午茶', '米其林餐厅', '水疗', '泳池', '购物廊', '礼宾服务'],
      roomTypes: [
        { id: '6a', name: '豪华客房', description: '45平米，港景', price: 4288, capacity: 2, amenities: ['海景', '大理石浴室', '管家'] },
        { id: '6b', name: '半岛套房', description: '100平米，转角海景', price: 8888, capacity: 2, amenities: ['客厅', '餐厅', '书房'] },
        { id: '6c', name: '总统套房', description: '300平米，半岛之巅', price: 38888, capacity: 4, amenities: ['多卧', '私人泳池', '直升机停机坪'] }
      ]
    }
  ];

  findAll(filters?: SearchFilters): Hotel[] {
    let result = [...this.hotels];
    
    if (filters?.city) {
      result = result.filter(h => h.city === filters.city);
    }
    
    if (filters?.minPrice !== undefined) {
      result = result.filter(h => h.pricePerNight >= filters.minPrice!);
    }
    
    if (filters?.maxPrice !== undefined) {
      result = result.filter(h => h.pricePerNight <= filters.maxPrice!);
    }
    
    if (filters?.rating !== undefined) {
      result = result.filter(h => h.rating >= filters.rating!);
    }
    
    return result;
  }

  findOne(id: string): Hotel {
    const hotel = this.hotels.find(h => h.id === id);
    if (!hotel) {
      throw new NotFoundException(`Hotel with ID ${id} not found`);
    }
    return hotel;
  }

  search(query: string): Hotel[] {
    const lowerQuery = query.toLowerCase();
    return this.hotels.filter(h => 
      h.name.toLowerCase().includes(lowerQuery) ||
      h.city.toLowerCase().includes(lowerQuery) ||
      h.description.toLowerCase().includes(lowerQuery)
    );
  }

  getCities(): string[] {
    return [...new Set(this.hotels.map(h => h.city))];
  }
}
