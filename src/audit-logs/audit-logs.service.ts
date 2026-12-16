import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class AuditLogsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.auditLog.findMany({
      select: {
        id: true,
        userId: true,
        actorType: true,
        tableName: true,
        recordId: true,
        action: true,
        oldValues: true,
        newValues: true,
        createdAt: true,
        user: { select: { id: true, fullName: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 200,
    });
  }

  async findOne(id: number) {
    const item = await this.prisma.auditLog.findUnique({
      where: { id },
      select: {
        id: true,
        userId: true,
        actorType: true,
        tableName: true,
        recordId: true,
        action: true,
        oldValues: true,
        newValues: true,
        createdAt: true,
        user: { select: { id: true, fullName: true, email: true } },
      },
    });
    if (!item) throw new NotFoundException(`No existe el registro de auditorÃ­a con ID ${id}`);
    return item;
  }
}
