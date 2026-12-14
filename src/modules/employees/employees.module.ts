import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { EmployeesController } from './presentation/employees.controller.js';
import { PrismaEmployeeRepository } from './infrastructure/prisma-employee.repository.js';
import { EMPLOYEE_REPOSITORY } from './employees.tokens.js';
import { CreateEmployeeUseCase } from './application/use-cases/create-employee.use-case.js';
import { GetAllEmployeesUseCase } from './application/use-cases/get-all-employees.use-case.js';
import { GetEmployeeByIdUseCase } from './application/use-cases/get-employee-by-id.use-case.js';
import { UpdateEmployeeUseCase } from './application/use-cases/update-employee.use-case.js';
import { DeleteEmployeeUseCase } from './application/use-cases/delete-employee.use-case.js';

@Module({
  controllers: [EmployeesController],
  providers: [
    PrismaService,
    {
      provide: EMPLOYEE_REPOSITORY,
      useClass: PrismaEmployeeRepository,
    },
    CreateEmployeeUseCase,
    GetAllEmployeesUseCase,
    GetEmployeeByIdUseCase,
    UpdateEmployeeUseCase,
    DeleteEmployeeUseCase,
  ],
  exports: [GetEmployeeByIdUseCase],
})
export class EmployeesModule {}
