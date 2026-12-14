import { CreateEmployeeDto } from '../dto/create-employee.dto.js';
import { UpdateEmployeeDto } from '../dto/update-employee.dto.js';
import { Employee } from '../../domain/entities/employee.entity.js';

export interface EmployeeRepository {
  create(data: CreateEmployeeDto): Promise<Employee>;
  findAll(): Promise<Employee[]>;
  findById(id: number): Promise<Employee | null>;
  findByEmail(email: string): Promise<Employee | null>;
  update(id: number, data: UpdateEmployeeDto): Promise<Employee>;
  softDelete(id: number): Promise<void>;
}
