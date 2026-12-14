import { Inject, Injectable } from '@nestjs/common';
import { AUDIT_LOG_REPOSITORY } from '../../audit-logs.tokens.js';
import type { AuditLogRepository } from '../ports/audit-log.repository.js';

@Injectable()
export class GetAllAuditLogsUseCase {
  constructor(
    @Inject(AUDIT_LOG_REPOSITORY)
    private readonly repository: AuditLogRepository,
  ) {}

  execute() {
    return this.repository.findAll();
  }
}
