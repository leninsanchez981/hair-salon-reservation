import { Inject, Injectable } from '@nestjs/common';
import type { EmployeeRepository } from '../ports/employee.repository.js';
import { EMPLOYEE_REPOSITORY } from '../../employees.tokens.js';
import { GetEmployeeByIdUseCase } from './get-employee-by-id.use-case.js';

@Injectable()
export class DeleteEmployeeUseCase {
  constructor(
    @Inject(EMPLOYEE_REPOSITORY)
    private readonly repository: EmployeeRepository,
    private readonly getEmployeeById: GetEmployeeByIdUseCase,
  ) {}

  async execute(id: number) {
    await this.getEmployeeById.execute(id);
    await this.repository.softDelete(id);

    return { message: 'Empleado desactivado correctamente' };
  }
}
