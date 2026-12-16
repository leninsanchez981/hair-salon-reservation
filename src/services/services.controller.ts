import { Body,Controller,Delete,Get,Param,ParseIntPipe,Patch,Post } from '@nestjs/common';
import { ServicesService } from './services.service.js';
import { CreateServiceDto } from './dto/create-service.dto.js';
import { UpdateServiceDto } from './dto/update-service.dto.js';
@Controller('services')
export class ServicesController {
  constructor(private readonly service:ServicesService) {}
  @Post() create(@Body() dto:CreateServiceDto) { return this.service.create(dto); }
  @Get() findAll() { return this.service.findAll(); }
  @Get(':id') findOne(@Param('id',ParseIntPipe) id:number) { return this.service.findOne(id); }
  @Patch(':id') update(@Param('id',ParseIntPipe) id:number,@Body() dto:UpdateServiceDto) { return this.service.update(id,dto); }
  @Delete(':id') remove(@Param('id',ParseIntPipe) id:number) { return this.service.remove(id); }
}
