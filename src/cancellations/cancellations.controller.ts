import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CancellationsService } from './cancellations.service.js';
import { CreateCancellationDto } from './dto/create-cancellation.dto.js';
import { UpdateCancellationDto } from './dto/update-cancellation.dto.js';

@Controller('cancellations')
export class CancellationsController {
  constructor(private readonly service: CancellationsService) {}
  @Post() create(@Body() dto: CreateCancellationDto) { return this.service.create(dto); }
  @Get() findAll() { return this.service.findAll(); }
  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.service.findOne(id); }
  @Patch(':id') update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCancellationDto) { return this.service.update(id, dto); }
}
