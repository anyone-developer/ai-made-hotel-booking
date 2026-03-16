import { Hotel, Booking, SearchFilters } from '@/types/hotel';
import { mockHotels } from './mock-data';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

// Simulated API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API functions - in production, these would call the actual backend
export async function getHotels(filters?: SearchFilters): Promise<Hotel[]> {
  await delay(300);
  
  let filteredHotels = [...mockHotels];
  
  if (filters?.city) {
    filteredHotels = filteredHotels.filter(h => h.city === filters.city);
  }
  
  if (filters?.minPrice !== undefined) {
    filteredHotels = filteredHotels.filter(h => h.pricePerNight >= filters.minPrice!);
  }
  
  if (filters?.maxPrice !== undefined) {
    filteredHotels = filteredHotels.filter(h => h.pricePerNight <= filters.maxPrice!);
  }
  
  if (filters?.rating !== undefined) {
    filteredHotels = filteredHotels.filter(h => h.rating >= filters.rating!);
  }
  
  return filteredHotels;
}

export async function getHotelById(id: string): Promise<Hotel | null> {
  await delay(200);
  return mockHotels.find(h => h.id === id) || null;
}

export async function searchHotels(query: string): Promise<Hotel[]> {
  await delay(300);
  const lowerQuery = query.toLowerCase();
  return mockHotels.filter(h => 
    h.name.toLowerCase().includes(lowerQuery) ||
    h.city.toLowerCase().includes(lowerQuery) ||
    h.description.toLowerCase().includes(lowerQuery)
  );
}

export async function createBooking(booking: Omit<Booking, 'id' | 'status'>): Promise<Booking> {
  await delay(500);
  
  // Simulate API call to backend
  const newBooking: Booking = {
    ...booking,
    id: `booking-${Date.now()}`,
    status: 'confirmed'
  };
  
  // In production, this would POST to the backend
  return newBooking;
}

export async function getBookingById(id: string): Promise<Booking | null> {
  await delay(200);
  // Mock - in production would fetch from backend
  return null;
}
