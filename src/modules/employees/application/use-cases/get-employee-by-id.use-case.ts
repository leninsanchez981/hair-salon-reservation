import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { EmployeeRepository } from '../ports/employee.repository.js';
import { EMPLOYEE_REPOSITORY } from '../../employees.tokens.js';

@Injectable()
export class GetEmployeeByIdUseCase {
  constructor(
    @Inject(EMPLOYEE_REPOSITORY)
    private readonly repository: EmployeeRepository,
  ) {}

  async execute(id: number) {
    const employee = await this.repository.findById(id);

    if (!employee) {
      throw new NotFoundException('Empleado no encontrado');
    }

    return employee;
  }
}
