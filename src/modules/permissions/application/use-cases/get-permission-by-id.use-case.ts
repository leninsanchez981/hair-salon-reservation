import {
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import type { PermissionRepository } from '../ports/permission.repository.js';
import { PERMISSION_REPOSITORY } from '../../permissions.tokens.js';

@Injectable()
export class GetPermissionByIdUseCase {
  constructor(
    @Inject(PERMISSION_REPOSITORY)
    private readonly permissionRepository: PermissionRepository,
  ) {}

  async execute(id: number) {
    const permission = await this.permissionRepository.findById(id);

    if (!permission) {
      throw new NotFoundException('Permiso no encontrado');
    }

    return permission;
  }
}
