import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service.js';
import { RolePermission } from '../domain/entities/role-permission.entity.js';
import type { RolePermissionRepository } from '../application/ports/role-permission.repository.js';

@Injectable()
export class PrismaRolePermissionRepository implements RolePermissionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(roleId: number, permissionId: number): Promise<RolePermission> {
    const record = await this.prisma.rolePermission.create({
      data: { roleId, permissionId },
    });

    return new RolePermission(record.roleId, record.permissionId);
  }

  async findAll(): Promise<RolePermission[]> {
    const records = await this.prisma.rolePermission.findMany({
      orderBy: [{ roleId: 'asc' }, { permissionId: 'asc' }],
    });

    return records.map(
      (record) => new RolePermission(record.roleId, record.permissionId),
    );
  }

  async findByRoleId(roleId: number): Promise<RolePermission[]> {
    const records = await this.prisma.rolePermission.findMany({
      where: { roleId },
    });

    return records.map(
      (record) => new RolePermission(record.roleId, record.permissionId),
    );
  }

  async findByPermissionId(permissionId: number): Promise<RolePermission[]> {
    const records = await this.prisma.rolePermission.findMany({
      where: { permissionId },
    });

    return records.map(
      (record) => new RolePermission(record.roleId, record.permissionId),
    );
  }

  async findByRoleAndPermission(
    roleId: number,
    permissionId: number,
  ): Promise<RolePermission | null> {
    const record = await this.prisma.rolePermission.findUnique({
      where: {
        roleId_permissionId: { roleId, permissionId },
      },
    });

    if (!record) return null;

    return new RolePermission(record.roleId, record.permissionId);
  }

  async delete(roleId: number, permissionId: number): Promise<void> {
    await this.prisma.rolePermission.delete({
      where: {
        roleId_permissionId: { roleId, permissionId },
      },
    });
  }
}
