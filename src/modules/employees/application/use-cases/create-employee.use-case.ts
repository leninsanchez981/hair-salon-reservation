import { ConflictException, Inject, Injectable } from '@nestjs/common';
import type { EmployeeRepository } from '../ports/employee.repository.js';
import { CreateEmployeeDto } from '../dto/create-employee.dto.js';
import { EMPLOYEE_REPOSITORY } from '../../employees.tokens.js';

@Injectable()
export class CreateEmployeeUseCase {
  constructor(
    @Inject(EMPLOYEE_REPOSITORY)
    private readonly repository: EmployeeRepository,
  ) {}

  async execute(data: CreateEmployeeDto) {
    const existing = await this.repository.findByEmail(data.email);

    if (existing) {
      throw new ConflictException('Ya existe un empleado con ese correo');
    }

    return this.repository.create(data);
  }
}
