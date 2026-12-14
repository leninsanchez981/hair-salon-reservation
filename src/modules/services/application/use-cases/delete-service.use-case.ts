import { Inject, Injectable } from '@nestjs/common';
import type { ServiceRepository } from '../ports/service.repository.js';
import { SERVICE_REPOSITORY } from '../../services.tokens.js';
import { GetServiceByIdUseCase } from './get-service-by-id.use-case.js';

@Injectable()
export class DeleteServiceUseCase {
  constructor(
    @Inject(SERVICE_REPOSITORY)
    private readonly repository: ServiceRepository,
    private readonly getServiceById: GetServiceByIdUseCase,
  ) {}

  async execute(id: number) {
    await this.getServiceById.execute(id);
    await this.repository.softDelete(id);

    return { message: 'Servicio desactivado correctamente' };
  }
}
