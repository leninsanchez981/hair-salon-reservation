import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { EmployeesModule } from '../employees/employees.module.js';
import { SchedulesController } from './presentation/schedules.controller.js';
import { PrismaScheduleRepository } from './infrastructure/prisma-schedule.repository.js';
import { SCHEDULE_REPOSITORY } from './schedules.tokens.js';
import { CreateScheduleUseCase } from './application/use-cases/create-schedule.use-case.js';
import { GetAllSchedulesUseCase } from './application/use-cases/get-all-schedules.use-case.js';
import { GetScheduleByIdUseCase } from './application/use-cases/get-schedule-by-id.use-case.js';
import { GetSchedulesByEmployeeUseCase } from './application/use-cases/get-schedules-by-employee.use-case.js';
import { UpdateScheduleUseCase } from './application/use-cases/update-schedule.use-case.js';
import { DeleteScheduleUseCase } from './application/use-cases/delete-schedule.use-case.js';

@Module({
  imports: [EmployeesModule],
  controllers: [SchedulesController],
  providers: [
    PrismaService,
    {
      provide: SCHEDULE_REPOSITORY,
      useClass: PrismaScheduleRepository,
    },
    CreateScheduleUseCase,
    GetAllSchedulesUseCase,
    GetScheduleByIdUseCase,
    GetSchedulesByEmployeeUseCase,
    UpdateScheduleUseCase,
    DeleteScheduleUseCase,
  ],
})
export class SchedulesModule {}
