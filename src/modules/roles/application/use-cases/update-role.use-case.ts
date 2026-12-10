import {
  Inject,
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { UpdateRoleDto } from '../dto/update-role.dto.js';
import type { RoleRepository } from '../ports/role.repository.js';
import { ROLE_REPOSITORY } from '../../roles.tokens.js';

@Injectable()
export class UpdateRoleUseCase {
  constructor(
    @Inject(ROLE_REPOSITORY)
    private readonly roleRepository: RoleRepository,
  ) {}

  async execute(id: number, dto: UpdateRoleDto) {
    const existingRole = await this.roleRepository.findById(id);

    if (!existingRole) {
      throw new NotFoundException('Rol no encontrado');
    }

    if (dto.name && dto.name !== existingRole.name) {
      const roleWithName = await this.roleRepository.findByName(dto.name);

      if (roleWithName) {
        throw new ConflictException('El nombre del rol ya está registrado');
      }
    }

    return this.roleRepository.update(id, {
      name: dto.name,
      description: dto.description,
    });
  }
}
