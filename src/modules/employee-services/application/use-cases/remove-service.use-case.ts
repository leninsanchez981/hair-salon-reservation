import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { EMPLOYEE_SERVICE_REPOSITORY } from '../../employee-services.tokens.js';
import type { EmployeeServiceRepository } from '../ports/employee-service.repository.js';

@Injectable()
export class RemoveServiceUseCase {
  constructor(
    @Inject(EMPLOYEE_SERVICE_REPOSITORY)
    private readonly repository: EmployeeServiceRepository,
  ) {}

  async execute(employeeId: number, serviceId: number) {
    const assignment = await this.repository.findByEmployeeAndService(employeeId, serviceId);

    if (!assignment) {
      throw new NotFoundException('La asignación no existe');
    }

    await this.repository.delete(employeeId, serviceId);
    return { message: 'Servicio retirado del empleado correctamente' };
  }
}
