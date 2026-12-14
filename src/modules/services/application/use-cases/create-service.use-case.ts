import { Inject, Injectable } from '@nestjs/common';
import type { ServiceRepository } from '../ports/service.repository.js';
import { CreateServiceDto } from '../dto/create-service.dto.js';
import { SERVICE_REPOSITORY } from '../../services.tokens.js';

@Injectable()
export class CreateServiceUseCase {
  constructor(
    @Inject(SERVICE_REPOSITORY)
    private readonly repository: ServiceRepository,
  ) {}

  execute(data: CreateServiceDto) {
    return this.repository.create(data);
  }
}
