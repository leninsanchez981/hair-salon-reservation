import { ConflictException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { EMPLOYEE_SERVICE_REPOSITORY } from '../../employee-services.tokens.js';
import type { EmployeeServiceRepository } from '../ports/employee-service.repository.js';

@Injectable()
export class AssignServiceUseCase {
  constructor(
    @Inject(EMPLOYEE_SERVICE_REPOSITORY)
    private readonly repository: EmployeeServiceRepository,
  ) {}

  async execute(employeeId: number, serviceId: number) {
    const existing = await this.repository.findByEmployeeAndService(employeeId, serviceId);

    if (existing) {
      throw new ConflictException('El servicio ya está asignado a este empleado');
    }

    try {
      return await this.repository.create(employeeId, serviceId);
    } catch (error) {
      if (error instanceof Error && error.message === 'EMPLOYEE_NOT_FOUND') {
        throw new NotFoundException('Empleado no encontrado o inactivo');
      }
      if (error instanceof Error && error.message === 'SERVICE_NOT_FOUND') {
        throw new NotFoundException('Servicio no encontrado o inactivo');
      }
      throw error;
    }
  }
}
