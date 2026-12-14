import { Inject, Injectable } from '@nestjs/common';
import { EMPLOYEE_SERVICE_REPOSITORY } from '../../employee-services.tokens.js';
import type { EmployeeServiceRepository } from '../ports/employee-service.repository.js';

@Injectable()
export class GetEmployeeServicesUseCase {
  constructor(
    @Inject(EMPLOYEE_SERVICE_REPOSITORY)
    private readonly repository: EmployeeServiceRepository,
  ) {}

  execute(employeeId: number) {
    return this.repository.findByEmployeeId(employeeId);
  }
}
