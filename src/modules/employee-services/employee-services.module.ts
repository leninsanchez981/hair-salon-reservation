import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { EmployeeServicesController } from './presentation/employee-services.controller.js';
import { PrismaEmployeeServiceRepository } from './infrastructure/prisma-employee-service.repository.js';
import { EMPLOYEE_SERVICE_REPOSITORY } from './employee-services.tokens.js';
import { AssignServiceUseCase } from './application/use-cases/assign-service.use-case.js';
import { GetAllEmployeeServicesUseCase } from './application/use-cases/get-all-employee-services.use-case.js';
import { GetEmployeeServicesUseCase } from './application/use-cases/get-employee-services.use-case.js';
import { GetServiceEmployeesUseCase } from './application/use-cases/get-service-employees.use-case.js';
import { RemoveServiceUseCase } from './application/use-cases/remove-service.use-case.js';

@Module({
  controllers: [EmployeeServicesController],
  providers: [
    PrismaService,
    {
      provide: EMPLOYEE_SERVICE_REPOSITORY,
      useClass: PrismaEmployeeServiceRepository,
    },
    AssignServiceUseCase,
    GetAllEmployeeServicesUseCase,
    GetEmployeeServicesUseCase,
    GetServiceEmployeesUseCase,
    RemoveServiceUseCase,
  ],
})
export class EmployeeServicesModule {}
