import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { AuditLogsController } from './presentation/audit-logs.controller.js';
import { PrismaAuditLogRepository } from './infrastructure/prisma-audit-log.repository.js';
import { AUDIT_LOG_REPOSITORY } from './audit-logs.tokens.js';
import { CreateAuditLogUseCase } from './application/use-cases/create-audit-log.use-case.js';
import { GetAllAuditLogsUseCase } from './application/use-cases/get-all-audit-logs.use-case.js';
import { GetAuditLogByIdUseCase } from './application/use-cases/get-audit-log-by-id.use-case.js';

@Module({
  controllers: [AuditLogsController],
  providers: [
    PrismaService,
    PrismaAuditLogRepository,
    {
      provide: AUDIT_LOG_REPOSITORY,
      useExisting: PrismaAuditLogRepository,
    },
    CreateAuditLogUseCase,
    GetAllAuditLogsUseCase,
    GetAuditLogByIdUseCase,
  ],
})
export class AuditLogsModule {}
