import {
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import type { RoleRepository } from '../ports/role.repository.js';
import { ROLE_REPOSITORY } from '../../roles.tokens.js';

@Injectable()
export class GetRoleByIdUseCase {
  constructor(
    @Inject(ROLE_REPOSITORY)
    private readonly roleRepository: RoleRepository,
  ) {}

  async execute(id: number) {
    const role = await this.roleRepository.findById(id);

    if (!role) {
      throw new NotFoundException('Rol no encontrado');
    }

    return role;
  }
}
