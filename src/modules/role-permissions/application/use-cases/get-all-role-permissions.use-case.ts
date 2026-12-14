import { Inject, Injectable } from '@nestjs/common';
import { ROLE_PERMISSION_REPOSITORY } from '../../role-permissions.tokens.js';
import type { RolePermissionRepository } from '../ports/role-permission.repository.js';

@Injectable()
export class GetAllRolePermissionsUseCase {
  constructor(
    @Inject(ROLE_PERMISSION_REPOSITORY)
    private readonly repository: RolePermissionRepository,
  ) {}

  async execute() {
    return this.repository.findAll();
  }
}
