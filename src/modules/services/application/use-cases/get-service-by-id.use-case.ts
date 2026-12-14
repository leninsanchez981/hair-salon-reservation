import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { ServiceRepository } from '../ports/service.repository.js';
import { SERVICE_REPOSITORY } from '../../services.tokens.js';

@Injectable()
export class GetServiceByIdUseCase {
  constructor(
    @Inject(SERVICE_REPOSITORY)
    private readonly repository: ServiceRepository,
  ) {}

  async execute(id: number) {
    const service = await this.repository.findById(id);

    if (!service) {
      throw new NotFoundException('Servicio no encontrado');
    }

    return service;
  }
}
