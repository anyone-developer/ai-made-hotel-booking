import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsNumber, IsDateString, Min, Max } from 'class-validator';

export interface Booking {
  id: string;
  hotelId: string;
  roomId: string;
  hotelName: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  pricePerNight: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  createdAt: string;
}

export class CreateBookingDto {
  @ApiProperty({ description: 'Hotel ID' })
  @IsString()
  hotelId: string;

  @ApiProperty({ description: 'Room type ID' })
  @IsString()
  roomId: string;

  @ApiProperty({ description: 'Check-in date (YYYY-MM-DD)' })
  @IsDateString()
  checkIn: string;

  @ApiProperty({ description: 'Check-out date (YYYY-MM-DD)' })
  @IsDateString()
  checkOut: string;

  @ApiProperty({ description: 'Number of guests', minimum: 1, maximum: 10 })
  @IsNumber()
  @Min(1)
  @Max(10)
  guests: number;

  @ApiProperty({ description: 'Guest full name' })
  @IsString()
  guestName: string;

  @ApiProperty({ description: 'Guest email' })
  @IsEmail()
  guestEmail: string;

  @ApiProperty({ description: 'Guest phone number' })
  @IsString()
  guestPhone: string;
}
