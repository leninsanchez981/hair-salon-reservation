import { Inject, Injectable } from '@nestjs/common';
import { UpdateServiceDto } from '../dto/update-service.dto.js';
import type { ServiceRepository } from '../ports/service.repository.js';
import { SERVICE_REPOSITORY } from '../../services.tokens.js';
import { GetServiceByIdUseCase } from './get-service-by-id.use-case.js';

@Injectable()
export class UpdateServiceUseCase {
  constructor(
    @Inject(SERVICE_REPOSITORY)
    private readonly repository: ServiceRepository,
    private readonly getServiceById: GetServiceByIdUseCase,
  ) {}

  async execute(id: number, data: UpdateServiceDto) {
    await this.getServiceById.execute(id);
    return this.repository.update(id, data);
  }
}
