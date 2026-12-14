import { Inject, Injectable } from '@nestjs/common';
import type { ScheduleRepository } from '../ports/schedule.repository.js';
import { SCHEDULE_REPOSITORY } from '../../schedules.tokens.js';
import { GetEmployeeByIdUseCase } from '../../../employees/application/use-cases/get-employee-by-id.use-case.js';

@Injectable()
export class GetSchedulesByEmployeeUseCase {
  constructor(
    @Inject(SCHEDULE_REPOSITORY)
    private readonly repository: ScheduleRepository,
    private readonly getEmployeeById: GetEmployeeByIdUseCase,
  ) {}

  async execute(employeeId: number) {
    await this.getEmployeeById.execute(employeeId);
    return this.repository.findByEmployeeId(employeeId);
  }
}

