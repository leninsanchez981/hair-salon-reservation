import type { EmployeeService } from '../../domain/entities/employee-service.entity.js';

export interface EmployeeServiceRepository {
  create(employeeId: number, serviceId: number): Promise<EmployeeService>;
  findAll(): Promise<unknown[]>;
  findByEmployeeId(employeeId: number): Promise<unknown[]>;
  findByServiceId(serviceId: number): Promise<unknown[]>;
  findByEmployeeAndService(employeeId: number, serviceId: number): Promise<EmployeeService | null>;
  delete(employeeId: number, serviceId: number): Promise<void>;
}
