import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '../../../prisma/prisma.service.js';

import type {
  PermissionRepository,
  CreatePermissionData,
} from '../application/ports/permission.repository.js';

import { Permission } from '../domain/entities/permission.entity.js';

@Injectable()
export class PrismaPermissionRepository
  implements PermissionRepository
{
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreatePermissionData): Promise<Permission> {
    const permission = await this.prisma.permission.create({
      data: {
        name: data.name,
        description: data.description,
      },
    });

    return this.toDomain(permission);
  }

  async findAll(): Promise<Permission[]> {
    const permissions = await this.prisma.permission.findMany({
      where: { deletedAt: null },
      orderBy: { id: 'asc' },
    });

    return permissions.map((permission) => this.toDomain(permission));
  }

  async findById(id: number): Promise<Permission | null> {
    const permission = await this.prisma.permission.findFirst({
      where: { id, deletedAt: null },
    });

    return permission ? this.toDomain(permission) : null;
  }

  async findByName(name: string): Promise<Permission | null> {
    const permission = await this.prisma.permission.findFirst({
      where: { name, deletedAt: null },
    });

    return permission ? this.toDomain(permission) : null;
  }

  async update(
    id: number,
    data: Partial<Permission>,
  ): Promise<Permission> {
    const existingPermission = await this.findById(id);

    if (!existingPermission) {
      throw new NotFoundException('Permiso no encontrado');
    }

    const permission = await this.prisma.permission.update({
      where: { id },
      data: {
        name: data.name,
        description: data.description,
        updatedAt: new Date(),
      },
    });

    return this.toDomain(permission);
  }

  async softDelete(id: number): Promise<void> {
    const existingPermission = await this.findById(id);

    if (!existingPermission) {
      throw new NotFoundException('Permiso no encontrado');
    }

    await this.prisma.permission.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }

  private toDomain(permission: {
    id: number;
    name: string;
    description: string | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
  }): Permission {
    return new Permission(
      permission.id,
      permission.name,
      permission.description,
      permission.createdAt,
      permission.updatedAt,
      permission.deletedAt,
    );
  }
}
