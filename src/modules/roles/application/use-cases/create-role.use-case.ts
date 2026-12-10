import {
  Inject,
  Injectable,
  ConflictException,
} from '@nestjs/common';

import { CreateRoleDto } from '../dto/create-role.dto.js';
import type { RoleRepository } from '../ports/role.repository.js';
import { ROLE_REPOSITORY } from '../../roles.tokens.js';

@Injectable()
export class CreateRoleUseCase {
  constructor(
    @Inject(ROLE_REPOSITORY)
    private readonly roleRepository: RoleRepository,
  ) {}

  async execute(dto: CreateRoleDto) {
    const existingRole = await this.roleRepository.findByName(dto.name);

    if (existingRole) {
      throw new ConflictException('El rol ya está registrado');
    }

    return this.roleRepository.create({
      name: dto.name,
      description: dto.description ?? null,
    });
  }
}
