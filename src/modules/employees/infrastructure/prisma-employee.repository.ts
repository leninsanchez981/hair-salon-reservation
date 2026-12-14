import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service.js';
import { CreateEmployeeDto } from '../application/dto/create-employee.dto.js';
import { UpdateEmployeeDto } from '../application/dto/update-employee.dto.js';
import type { EmployeeRepository } from '../application/ports/employee.repository.js';
import { Employee } from '../domain/entities/employee.entity.js';

@Injectable()
export class PrismaEmployeeRepository implements EmployeeRepository {
  constructor(private readonly prisma: PrismaService) {}

  private toEntity(record: any): Employee {
    return new Employee(
      record.id,
      record.fullName,
      record.email,
      record.phone,
      record.active,
      record.createdAt,
      record.updatedAt,
    );
  }

  async create(data: CreateEmployeeDto): Promise<Employee> {
    const record = await this.prisma.employee.create({
      data,
    });

    return this.toEntity(record);
  }

  async findAll(): Promise<Employee[]> {
    const records = await this.prisma.employee.findMany({
      where: { deletedAt: null },
      orderBy: { id: 'asc' },
    });

    return records.map((record) => this.toEntity(record));
  }

  async findById(id: number): Promise<Employee | null> {
    const record = await this.prisma.employee.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    return record ? this.toEntity(record) : null;
  }

  async findByEmail(email: string): Promise<Employee | null> {
    const record = await this.prisma.employee.findFirst({
      where: {
        email,
        deletedAt: null,
      },
    });

    return record ? this.toEntity(record) : null;
  }

  async update(id: number, data: UpdateEmployeeDto): Promise<Employee> {
    const record = await this.prisma.employee.update({
      where: { id },
      data,
    });

    return this.toEntity(record);
  }

  async softDelete(id: number): Promise<void> {
    await this.prisma.employee.update({
      where: { id },
      data: {
        active: false,
        deletedAt: new Date(),
      },
    });
  }
}
