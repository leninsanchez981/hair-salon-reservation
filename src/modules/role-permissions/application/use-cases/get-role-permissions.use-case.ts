import { Inject, Injectable } from '@nestjs/common';
import { ROLE_PERMISSION_REPOSITORY } from '../../role-permissions.tokens.js';
import type { RolePermissionRepository } from '../ports/role-permission.repository.js';
import { GetRoleByIdUseCase } from '../../../roles/application/use-cases/get-role-by-id.use-case.js';

@Injectable()
export class GetRolePermissionsUseCase {
  constructor(
    @Inject(ROLE_PERMISSION_REPOSITORY)
    private readonly repository: RolePermissionRepository,
    private readonly getRoleById: GetRoleByIdUseCase,
  ) {}

  async execute(roleId: number) {
    await this.getRoleById.execute(roleId);
    return this.repository.findByRoleId(roleId);
  }
}
