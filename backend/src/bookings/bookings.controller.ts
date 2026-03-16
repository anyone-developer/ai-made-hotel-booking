import { Controller, Get, Post, Param, Body, Query, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';
import { BookingsService } from './bookings.service';
import { Booking, CreateBookingDto } from './booking.interface';

@ApiTags('bookings')
@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new booking' })
  @ApiBody({ type: CreateBookingDto })
  create(@Body() dto: CreateBookingDto): Booking {
    return this.bookingsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all bookings' })
  findAll(): Booking[] {
    return this.bookingsService.findAll();
  }

  @Get('email/:email')
  @ApiOperation({ summary: 'Get bookings by email' })
  @ApiParam({ name: 'email', type: String })
  findByEmail(@Param('email') email: string): Booking[] {
    return this.bookingsService.findByEmail(email);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get booking by ID' })
  @ApiParam({ name: 'id', type: String })
  findOne(@Param('id') id: string): Booking {
    return this.bookingsService.findOne(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Cancel a booking' })
  @ApiParam({ name: 'id', type: String })
  cancel(@Param('id') id: string): Booking {
    return this.bookingsService.cancel(id);
  }
}
