import {
  ConflictException,
  Inject,
  Injectable,
} from '@nestjs/common';
import type { EmployeeRepository } from '../ports/employee.repository.js';
import { UpdateEmployeeDto } from '../dto/update-employee.dto.js';
import { EMPLOYEE_REPOSITORY } from '../../employees.tokens.js';
import { GetEmployeeByIdUseCase } from './get-employee-by-id.use-case.js';

@Injectable()
export class UpdateEmployeeUseCase {
  constructor(
    @Inject(EMPLOYEE_REPOSITORY)
    private readonly repository: EmployeeRepository,
    private readonly getEmployeeById: GetEmployeeByIdUseCase,
  ) {}

  async execute(id: number, data: UpdateEmployeeDto) {
    await this.getEmployeeById.execute(id);

    if (data.email) {
      const existing = await this.repository.findByEmail(data.email);

      if (existing && existing.id !== id) {
        throw new ConflictException('Ese correo ya pertenece a otro empleado');
      }
    }

    return this.repository.update(id, data);
  }
}
