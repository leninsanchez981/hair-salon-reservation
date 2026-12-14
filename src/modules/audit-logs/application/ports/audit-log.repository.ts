import type { CreateAuditLogDto } from '../dto/create-audit-log.dto.js';

export interface AuditLogRepository {
  create(data: CreateAuditLogDto): Promise<unknown>;
  findAll(): Promise<unknown[]>;
  findById(id: number): Promise<unknown | null>;
}
