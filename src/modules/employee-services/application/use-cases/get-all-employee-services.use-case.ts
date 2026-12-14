import { Inject, Injectable } from '@nestjs/common';
import { EMPLOYEE_SERVICE_REPOSITORY } from '../../employee-services.tokens.js';
import type { EmployeeServiceRepository } from '../ports/employee-service.repository.js';

@Injectable()
export class GetAllEmployeeServicesUseCase {
  constructor(
    @Inject(EMPLOYEE_SERVICE_REPOSITORY)
    private readonly repository: EmployeeServiceRepository,
  ) {}

  execute() {
    return this.repository.findAll();
  }
}
