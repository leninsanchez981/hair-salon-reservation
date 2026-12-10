import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '../../../prisma/prisma.service.js';

import type {
  RoleRepository,
  CreateRoleData,
} from '../application/ports/role.repository.js';

import { Role } from '../domain/entities/role.entity.js';

@Injectable()
export class PrismaRoleRepository implements RoleRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateRoleData): Promise<Role> {
    const role = await this.prisma.role.create({
      data: {
        name: data.name,
        description: data.description,
      },
    });

    return this.toDomain(role);
  }

  async findAll(): Promise<Role[]> {
    const roles = await this.prisma.role.findMany({
      where: { deletedAt: null },
      orderBy: { id: 'asc' },
    });

    return roles.map((role) => this.toDomain(role));
  }

  async findById(id: number): Promise<Role | null> {
    const role = await this.prisma.role.findFirst({
      where: { id, deletedAt: null },
    });

    return role ? this.toDomain(role) : null;
  }

  async findByName(name: string): Promise<Role | null> {
    const role = await this.prisma.role.findFirst({
      where: { name, deletedAt: null },
    });

    return role ? this.toDomain(role) : null;
  }

  async update(id: number, data: Partial<Role>): Promise<Role> {
    const existingRole = await this.findById(id);

    if (!existingRole) {
      throw new NotFoundException('Rol no encontrado');
    }

    const role = await this.prisma.role.update({
      where: { id },
      data: {
        name: data.name,
        description: data.description,
        updatedAt: new Date(),
      },
    });

    return this.toDomain(role);
  }

  async softDelete(id: number): Promise<void> {
    const existingRole = await this.findById(id);

    if (!existingRole) {
      throw new NotFoundException('Rol no encontrado');
    }

    await this.prisma.role.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }

  private toDomain(role: {
    id: number;
    name: string;
    description: string | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
  }): Role {
    return new Role(
      role.id,
      role.name,
      role.description,
      role.createdAt,
      role.updatedAt,
      role.deletedAt,
    );
  }
}
