import { Inject, Injectable } from '@nestjs/common';
import type { EmployeeRepository } from '../ports/employee.repository.js';
import { EMPLOYEE_REPOSITORY } from '../../employees.tokens.js';

@Injectable()
export class GetAllEmployeesUseCase {
  constructor(
    @Inject(EMPLOYEE_REPOSITORY)
    private readonly repository: EmployeeRepository,
  ) {}

  execute() {
    return this.repository.findAll();
  }
}
