import { Inject, Injectable } from '@nestjs/common';
import type { ServiceRepository } from '../ports/service.repository.js';
import { SERVICE_REPOSITORY } from '../../services.tokens.js';

@Injectable()
export class GetAllServicesUseCase {
  constructor(
    @Inject(SERVICE_REPOSITORY)
    private readonly repository: ServiceRepository,
  ) {}

  execute() {
    return this.repository.findAll();
  }
}
