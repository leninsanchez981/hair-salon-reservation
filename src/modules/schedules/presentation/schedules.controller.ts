import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateScheduleDto } from '../application/dto/create-schedule.dto.js';
import { UpdateScheduleDto } from '../application/dto/update-schedule.dto.js';
import { CreateScheduleUseCase } from '../application/use-cases/create-schedule.use-case.js';
import { GetAllSchedulesUseCase } from '../application/use-cases/get-all-schedules.use-case.js';
import { GetScheduleByIdUseCase } from '../application/use-cases/get-schedule-by-id.use-case.js';
import { GetSchedulesByEmployeeUseCase } from '../application/use-cases/get-schedules-by-employee.use-case.js';
import { UpdateScheduleUseCase } from '../application/use-cases/update-schedule.use-case.js';
import { DeleteScheduleUseCase } from '../application/use-cases/delete-schedule.use-case.js';

@Controller('schedules')
export class SchedulesController {
  constructor(
    private readonly createSchedule: CreateScheduleUseCase,
    private readonly getAllSchedules: GetAllSchedulesUseCase,
    private readonly getScheduleById: GetScheduleByIdUseCase,
    private readonly getSchedulesByEmployee: GetSchedulesByEmployeeUseCase,
    private readonly updateSchedule: UpdateScheduleUseCase,
    private readonly deleteSchedule: DeleteScheduleUseCase,
  ) {}

  @Post()
  create(@Body() dto: CreateScheduleDto) {
    return this.createSchedule.execute(dto);
  }

  @Get()
  findAll() {
    return this.getAllSchedules.execute();
  }

  @Get('employee/:employeeId')
  findByEmployee(
    @Param('employeeId', ParseIntPipe) employeeId: number,
  ) {
    return this.getSchedulesByEmployee.execute(employeeId);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.getScheduleById.execute(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateScheduleDto,
  ) {
    return this.updateSchedule.execute(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.deleteSchedule.execute(id);
  }
}
