import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { CreateAuditLogUseCase } from '../application/use-cases/create-audit-log.use-case.js';
import { GetAllAuditLogsUseCase } from '../application/use-cases/get-all-audit-logs.use-case.js';
import { GetAuditLogByIdUseCase } from '../application/use-cases/get-audit-log-by-id.use-case.js';
import { CreateAuditLogDto } from '../application/dto/create-audit-log.dto.js';

@Controller('audit-logs')
export class AuditLogsController {
  constructor(
    private readonly createAuditLog: CreateAuditLogUseCase,
    private readonly getAllAuditLogs: GetAllAuditLogsUseCase,
    private readonly getAuditLogById: GetAuditLogByIdUseCase,
  ) {}

  @Post()
  create(@Body() data: CreateAuditLogDto) {
    return this.createAuditLog.execute(data);
  }

  @Get()
  findAll() {
    return this.getAllAuditLogs.execute();
  }

  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.getAuditLogById.execute(id);
  }
}
