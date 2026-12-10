import { Inject, Injectable } from '@nestjs/common';

import type { RoleRepository } from '../ports/role.repository.js';
import { ROLE_REPOSITORY } from '../../roles.tokens.js';

@Injectable()
export class GetAllRolesUseCase {
  constructor(
    @Inject(ROLE_REPOSITORY)
    private readonly roleRepository: RoleRepository,
  ) {}

  async execute() {
    return this.roleRepository.findAll();
  }
}
