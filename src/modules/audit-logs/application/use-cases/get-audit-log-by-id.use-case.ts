import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { AUDIT_LOG_REPOSITORY } from '../../audit-logs.tokens.js';
import type { AuditLogRepository } from '../ports/audit-log.repository.js';

@Injectable()
export class GetAuditLogByIdUseCase {
  constructor(
    @Inject(AUDIT_LOG_REPOSITORY)
    private readonly repository: AuditLogRepository,
  ) {}

  async execute(id: number) {
    const log = await this.repository.findById(id);

    if (!log) {
      throw new NotFoundException('Registro de auditoría no encontrado');
    }

    return log;
  }
}
