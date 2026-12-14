import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service.js';
import { ScheduleRepository } from '../application/ports/schedule.repository.js';
import { CreateScheduleDto } from '../application/dto/create-schedule.dto.js';
import { UpdateScheduleDto } from '../application/dto/update-schedule.dto.js';
import { ScheduleEntity } from '../domain/entities/schedule.entity.js';

@Injectable()
export class PrismaScheduleRepository implements ScheduleRepository {
  constructor(private readonly prisma: PrismaService) {}

  private toTime(value: string): Date {
    return new Date(`1970-01-01T${value}:00.000Z`);
  }

  private toTimeString(value: Date): string {
    return value.toISOString().slice(11, 16);
  }

  private map(schedule: any): ScheduleEntity {
    return new ScheduleEntity(
      schedule.id,
      schedule.employeeId,
      schedule.dayOfWeek,
      this.toTimeString(schedule.startTime),
      this.toTimeString(schedule.endTime),
      schedule.active,
      schedule.createdAt,
      schedule.updatedAt,
    );
  }

  async create(data: CreateScheduleDto): Promise<ScheduleEntity> {
    const schedule = await this.prisma.schedule.create({
      data: {
        employeeId: data.employeeId,
        dayOfWeek: data.dayOfWeek,
        startTime: this.toTime(data.startTime),
        endTime: this.toTime(data.endTime),
      },
    });

    return this.map(schedule);
  }

  async findAll(): Promise<ScheduleEntity[]> {
    const schedules = await this.prisma.schedule.findMany({
      where: { deletedAt: null },
      orderBy: [{ employeeId: 'asc' }, { dayOfWeek: 'asc' }],
    });

    return schedules.map((schedule) => this.map(schedule));
  }

  async findById(id: number): Promise<ScheduleEntity | null> {
    const schedule = await this.prisma.schedule.findFirst({
      where: { id, deletedAt: null },
    });

    return schedule ? this.map(schedule) : null;
  }

  async findByEmployeeId(employeeId: number): Promise<ScheduleEntity[]> {
    const schedules = await this.prisma.schedule.findMany({
      where: { employeeId, deletedAt: null },
      orderBy: { dayOfWeek: 'asc' },
    });

    return schedules.map((schedule) => this.map(schedule));
  }

  async update(
    id: number,
    data: UpdateScheduleDto,
  ): Promise<ScheduleEntity> {
    const schedule = await this.prisma.schedule.update({
      where: { id },
      data: {
        ...(data.dayOfWeek !== undefined && {
          dayOfWeek: data.dayOfWeek,
        }),
        ...(data.startTime !== undefined && {
          startTime: this.toTime(data.startTime),
        }),
        ...(data.endTime !== undefined && {
          endTime: this.toTime(data.endTime),
        }),
      },
    });

    return this.map(schedule);
  }

  async softDelete(id: number): Promise<void> {
    await this.prisma.schedule.update({
      where: { id },
      data: {
        active: false,
        deletedAt: new Date(),
      },
    });
  }
}
