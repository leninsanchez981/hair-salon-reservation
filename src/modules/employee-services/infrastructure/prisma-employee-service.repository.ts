import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service.js';
import { EmployeeService } from '../domain/entities/employee-service.entity.js';
import type { EmployeeServiceRepository } from '../application/ports/employee-service.repository.js';

@Injectable()
export class PrismaEmployeeServiceRepository implements EmployeeServiceRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(employeeId: number, serviceId: number): Promise<EmployeeService> {
    const employee = await this.prisma.employee.findFirst({
      where: { id: employeeId, active: true, deletedAt: null },
    });

    if (!employee) {
      throw new Error('EMPLOYEE_NOT_FOUND');
    }

    const service = await this.prisma.service.findFirst({
      where: { id: serviceId, active: true, deletedAt: null },
    });

    if (!service) {
      throw new Error('SERVICE_NOT_FOUND');
    }

    const assignment = await this.prisma.employeeService.create({
      data: { employeeId, serviceId },
    });

    return new EmployeeService(assignment.employeeId, assignment.serviceId);
  }

  findAll(): Promise<unknown[]> {
    return this.prisma.employeeService.findMany({
      include: { employee: true, service: true },
    });
  }

  findByEmployeeId(employeeId: number): Promise<unknown[]> {
    return this.prisma.employeeService.findMany({
      where: { employeeId },
      include: { service: true },
    });
  }

  findByServiceId(serviceId: number): Promise<unknown[]> {
    return this.prisma.employeeService.findMany({
      where: { serviceId },
      include: { employee: true },
    });
  }

  async findByEmployeeAndService(
    employeeId: number,
    serviceId: number,
  ): Promise<EmployeeService | null> {
    const assignment = await this.prisma.employeeService.findUnique({
      where: {
        employeeId_serviceId: { employeeId, serviceId },
      },
    });

    if (!assignment) return null;

    return new EmployeeService(assignment.employeeId, assignment.serviceId);
  }

  async delete(employeeId: number, serviceId: number): Promise<void> {
    await this.prisma.employeeService.delete({
      where: {
        employeeId_serviceId: { employeeId, serviceId },
      },
    });
  }
}
