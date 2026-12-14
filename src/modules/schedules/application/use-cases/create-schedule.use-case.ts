import { Inject, Injectable, BadRequestException } from '@nestjs/common';
import { CreateScheduleDto } from '../dto/create-schedule.dto.js';
import type { ScheduleRepository } from '../ports/schedule.repository.js';
import { SCHEDULE_REPOSITORY } from '../../schedules.tokens.js';
import { GetEmployeeByIdUseCase } from '../../../employees/application/use-cases/get-employee-by-id.use-case.js';

@Injectable()
export class CreateScheduleUseCase {
  constructor(
    @Inject(SCHEDULE_REPOSITORY)
    private readonly repository: ScheduleRepository,
    private readonly getEmployeeById: GetEmployeeByIdUseCase,
  ) {}

  async execute(data: CreateScheduleDto) {
    await this.getEmployeeById.execute(data.employeeId);

    if (data.startTime >= data.endTime) {
      throw new BadRequestException(
        'La hora de inicio debe ser anterior a la hora de finalización',
      );
    }

    return this.repository.create(data);
  }
}

