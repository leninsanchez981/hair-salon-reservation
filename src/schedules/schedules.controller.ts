import { Body,Controller,Delete,Get,Param,ParseIntPipe,Patch,Post } from '@nestjs/common';
import { SchedulesService } from './schedules.service.js';
import { CreateScheduleDto } from './dto/create-schedule.dto.js';
import { UpdateScheduleDto } from './dto/update-schedule.dto.js';
@Controller('schedules')
export class SchedulesController {
  constructor(private readonly service:SchedulesService) {}
  @Post() create(@Body() dto:CreateScheduleDto) { return this.service.create(dto); }
  @Get() findAll() { return this.service.findAll(); }
  @Get(':id') findOne(@Param('id',ParseIntPipe) id:number) { return this.service.findOne(id); }
  @Patch(':id') update(@Param('id',ParseIntPipe) id:number,@Body() dto:UpdateScheduleDto) { return this.service.update(id,dto); }
  @Delete(':id') remove(@Param('id',ParseIntPipe) id:number) { return this.service.remove(id); }
}
