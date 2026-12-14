import { Inject, Injectable } from '@nestjs/common';
import { AUDIT_LOG_REPOSITORY } from '../../audit-logs.tokens.js';
import type { AuditLogRepository } from '../ports/audit-log.repository.js';
import type { CreateAuditLogDto } from '../dto/create-audit-log.dto.js';

@Injectable()
export class CreateAuditLogUseCase {
  constructor(
    @Inject(AUDIT_LOG_REPOSITORY)
    private readonly repository: AuditLogRepository,
  ) {}

  execute(data: CreateAuditLogDto) {
    return this.repository.create(data);
  }
}
