import { Inject, Injectable } from '@nestjs/common';
import type { ScheduleRepository } from '../ports/schedule.repository.js';
import { SCHEDULE_REPOSITORY } from '../../schedules.tokens.js';

@Injectable()
export class GetAllSchedulesUseCase {
  constructor(
    @Inject(SCHEDULE_REPOSITORY)
    private readonly repository: ScheduleRepository,
  ) {}

  execute() {
    return this.repository.findAll();
  }
}

