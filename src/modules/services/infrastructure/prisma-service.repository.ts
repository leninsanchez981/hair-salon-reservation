import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service.js';
import { CreateServiceDto } from '../application/dto/create-service.dto.js';
import { UpdateServiceDto } from '../application/dto/update-service.dto.js';
import type { ServiceRepository } from '../application/ports/service.repository.js';
import { Service } from '../domain/entities/service.entity.js';

@Injectable()
export class PrismaServiceRepository implements ServiceRepository {
  constructor(private readonly prisma: PrismaService) {}

  private toEntity(record: any): Service {
    return new Service(
      record.id,
      record.name,
      record.description,
      Number(record.price),
      record.durationMinutes,
      record.active,
      record.createdAt,
      record.updatedAt,
    );
  }

  async create(data: CreateServiceDto): Promise<Service> {
    const record = await this.prisma.service.create({
      data,
    });

    return this.toEntity(record);
  }

  async findAll(): Promise<Service[]> {
    const records = await this.prisma.service.findMany({
      where: { deletedAt: null },
      orderBy: { id: 'asc' },
    });

    return records.map((record) => this.toEntity(record));
  }

  async findById(id: number): Promise<Service | null> {
    const record = await this.prisma.service.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    return record ? this.toEntity(record) : null;
  }

  async update(id: number, data: UpdateServiceDto): Promise<Service> {
    const record = await this.prisma.service.update({
      where: { id },
      data,
    });

    return this.toEntity(record);
  }

  async softDelete(id: number): Promise<void> {
    await this.prisma.service.update({
      where: { id },
      data: {
        active: false,
        deletedAt: new Date(),
      },
    });
  }
}
