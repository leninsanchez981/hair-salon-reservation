import { ScheduleEntity } from '../../domain/entities/schedule.entity.js';
import { CreateScheduleDto } from '../dto/create-schedule.dto.js';
import { UpdateScheduleDto } from '../dto/update-schedule.dto.js';

export interface ScheduleRepository {
  create(data: CreateScheduleDto): Promise<ScheduleEntity>;
  findAll(): Promise<ScheduleEntity[]>;
  findById(id: number): Promise<ScheduleEntity | null>;
  findByEmployeeId(employeeId: number): Promise<ScheduleEntity[]>;
  update(id: number, data: UpdateScheduleDto): Promise<ScheduleEntity>;
  softDelete(id: number): Promise<void>;
}
