import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { Booking, CreateBookingDto } from './booking.interface';
import { HotelsService } from '../hotels/hotels.service';

@Injectable()
export class BookingsService {
  private bookings: Booking[] = [];

  constructor(private readonly hotelsService: HotelsService) {}

  create(dto: CreateBookingDto): Booking {
    // Validate hotel exists
    const hotel = this.hotelsService.findOne(dto.hotelId);
    if (!hotel) {
      throw new NotFoundException(`Hotel with ID ${dto.hotelId} not found`);
    }

    // Find room type
    const room = hotel.roomTypes.find(r => r.id === dto.roomId);
    if (!room) {
      throw new NotFoundException(`Room type with ID ${dto.roomId} not found`);
    }

    // Validate dates
    const checkIn = new Date(dto.checkIn);
    const checkOut = new Date(dto.checkOut);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (checkIn < today) {
      throw new BadRequestException('Check-in date cannot be in the past');
    }

    if (checkOut <= checkIn) {
      throw new BadRequestException('Check-out date must be after check-in date');
    }

    // Validate guest count
    if (dto.guests > room.capacity) {
      throw new BadRequestException(`Room capacity is ${room.capacity} guests`);
    }

    // Calculate nights and total price
    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
    const totalPrice = room.price * nights;

    // Create booking
    const booking: Booking = {
      id: `HB${Date.now().toString().slice(-8)}`,
      hotelId: dto.hotelId,
      roomId: dto.roomId,
      hotelName: hotel.name,
      roomName: room.name,
      checkIn: dto.checkIn,
      checkOut: dto.checkOut,
      guests: dto.guests,
      nights,
      pricePerNight: room.price,
      totalPrice,
      status: 'confirmed',
      guestName: dto.guestName,
      guestEmail: dto.guestEmail,
      guestPhone: dto.guestPhone,
      createdAt: new Date().toISOString(),
    };

    this.bookings.push(booking);
    return booking;
  }

  findAll(): Booking[] {
    return this.bookings;
  }

  findOne(id: string): Booking {
    const booking = this.bookings.find(b => b.id === id);
    if (!booking) {
      throw new NotFoundException(`Booking with ID ${id} not found`);
    }
    return booking;
  }

  cancel(id: string): Booking {
    const booking = this.findOne(id);
    if (booking.status === 'cancelled') {
      throw new BadRequestException('Booking is already cancelled');
    }
    booking.status = 'cancelled';
    return booking;
  }

  findByEmail(email: string): Booking[] {
    return this.bookings.filter(b => b.guestEmail === email);
  }
}
