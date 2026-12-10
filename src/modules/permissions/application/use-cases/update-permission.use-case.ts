import {
  Inject,
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { UpdatePermissionDto } from '../dto/update-permission.dto.js';
import type { PermissionRepository } from '../ports/permission.repository.js';
import { PERMISSION_REPOSITORY } from '../../permissions.tokens.js';

@Injectable()
export class UpdatePermissionUseCase {
  constructor(
    @Inject(PERMISSION_REPOSITORY)
    private readonly permissionRepository: PermissionRepository,
  ) {}

  async execute(id: number, dto: UpdatePermissionDto) {
    const existingPermission =
      await this.permissionRepository.findById(id);

    if (!existingPermission) {
      throw new NotFoundException('Permiso no encontrado');
    }

    if (
      dto.name &&
      dto.name !== existingPermission.name
    ) {
      const permissionWithName =
        await this.permissionRepository.findByName(dto.name);

      if (permissionWithName) {
        throw new ConflictException(
          'El nombre del permiso ya está registrado',
        );
      }
    }

    return this.permissionRepository.update(id, {
      name: dto.name,
      description: dto.description,
    });
  }
}
