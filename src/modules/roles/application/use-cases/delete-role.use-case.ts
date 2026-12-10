import {
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import type { RoleRepository } from '../ports/role.repository.js';
import { ROLE_REPOSITORY } from '../../roles.tokens.js';

@Injectable()
export class DeleteRoleUseCase {
  constructor(
    @Inject(ROLE_REPOSITORY)
    private readonly roleRepository: RoleRepository,
  ) {}

  async execute(id: number): Promise<void> {
    const role = await this.roleRepository.findById(id);

    if (!role) {
      throw new NotFoundException('Rol no encontrado');
    }

    await this.roleRepository.softDelete(id);
  }
}
