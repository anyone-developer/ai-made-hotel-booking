import { Controller, Get, Query, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery, ApiParam } from '@nestjs/swagger';
import { HotelsService } from './hotels.service';
import { Hotel, SearchFilters } from './hotel.interface';

@ApiTags('hotels')
@Controller('hotels')
export class HotelsController {
  constructor(private readonly hotelsService: HotelsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all hotels with optional filters' })
  @ApiQuery({ name: 'city', required: false, type: String })
  @ApiQuery({ name: 'minPrice', required: false, type: Number })
  @ApiQuery({ name: 'maxPrice', required: false, type: Number })
  @ApiQuery({ name: 'rating', required: false, type: Number })
  findAll(
    @Query('city') city?: string,
    @Query('minPrice') minPrice?: number,
    @Query('maxPrice') maxPrice?: number,
    @Query('rating') rating?: number,
  ): Hotel[] {
    const filters: SearchFilters = {};
    if (city) filters.city = city;
    if (minPrice) filters.minPrice = Number(minPrice);
    if (maxPrice) filters.maxPrice = Number(maxPrice);
    if (rating) filters.rating = Number(rating);
    
    return this.hotelsService.findAll(filters);
  }

  @Get('search')
  @ApiOperation({ summary: 'Search hotels by query string' })
  @ApiQuery({ name: 'q', required: true, type: String })
  search(@Query('q') query: string): Hotel[] {
    return this.hotelsService.search(query);
  }

  @Get('cities')
  @ApiOperation({ summary: 'Get all available cities' })
  getCities(): string[] {
    return this.hotelsService.getCities();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get hotel by ID' })
  @ApiParam({ name: 'id', type: String })
  findOne(@Param('id') id: string): Hotel {
    return this.hotelsService.findOne(id);
  }
}
