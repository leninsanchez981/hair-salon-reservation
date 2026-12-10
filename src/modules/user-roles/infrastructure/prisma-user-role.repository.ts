import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service.js';
import { UserRole } from '../domain/entities/user-role.entity.js';
import type { UserRoleRepository } from '../application/ports/user-role.repository.js';

@Injectable()
export class PrismaUserRoleRepository implements UserRoleRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, roleId: number): Promise<UserRole> {
    const record = await this.prisma.userRole.create({
      data: {
        userId,
        roleId,
      },
    });

    return new UserRole(record.userId, record.roleId);
  }

  async findAll(): Promise<UserRole[]> {
    const records = await this.prisma.userRole.findMany({
      orderBy: [{ userId: 'asc' }, { roleId: 'asc' }],
    });

    return records.map(
      (record) => new UserRole(record.userId, record.roleId),
    );
  }

  async findByUserId(userId: number): Promise<UserRole[]> {
    const records = await this.prisma.userRole.findMany({
      where: { userId },
    });

    return records.map(
      (record) => new UserRole(record.userId, record.roleId),
    );
  }

  async findByRoleId(roleId: number): Promise<UserRole[]> {
    const records = await this.prisma.userRole.findMany({
      where: { roleId },
    });

    return records.map(
      (record) => new UserRole(record.userId, record.roleId),
    );
  }

  async findByUserAndRole(
    userId: number,
    roleId: number,
  ): Promise<UserRole | null> {
    const record = await this.prisma.userRole.findUnique({
      where: {
        userId_roleId: {
          userId,
          roleId,
        },
      },
    });

    if (!record) return null;

    return new UserRole(record.userId, record.roleId);
  }

  async delete(userId: number, roleId: number): Promise<void> {
    await this.prisma.userRole.delete({
      where: {
        userId_roleId: {
          userId,
          roleId,
        },
      },
    });
  }
}