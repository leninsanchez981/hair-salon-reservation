import {
  Inject,
  Injectable,
  ConflictException,
} from '@nestjs/common';

import { CreatePermissionDto } from '../dto/create-permission.dto.js';
import type { PermissionRepository } from '../ports/permission.repository.js';
import { PERMISSION_REPOSITORY } from '../../permissions.tokens.js';

@Injectable()
export class CreatePermissionUseCase {
  constructor(
    @Inject(PERMISSION_REPOSITORY)
    private readonly permissionRepository: PermissionRepository,
  ) {}

  async execute(dto: CreatePermissionDto) {
    const existingPermission = await this.permissionRepository.findByName(
      dto.name,
    );

    if (existingPermission) {
      throw new ConflictException('El permiso ya está registrado');
    }

    return this.permissionRepository.create({
      name: dto.name,
      description: dto.description ?? null,
    });
  }
}
