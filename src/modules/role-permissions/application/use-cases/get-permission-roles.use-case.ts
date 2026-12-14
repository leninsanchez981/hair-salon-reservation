import { Inject, Injectable } from '@nestjs/common';
import { ROLE_PERMISSION_REPOSITORY } from '../../role-permissions.tokens.js';
import type { RolePermissionRepository } from '../ports/role-permission.repository.js';
import { GetPermissionByIdUseCase } from '../../../permissions/application/use-cases/get-permission-by-id.use-case.js';

@Injectable()
export class GetPermissionRolesUseCase {
  constructor(
    @Inject(ROLE_PERMISSION_REPOSITORY)
    private readonly repository: RolePermissionRepository,
    private readonly getPermissionById: GetPermissionByIdUseCase,
  ) {}

  async execute(permissionId: number) {
    await this.getPermissionById.execute(permissionId);
    return this.repository.findByPermissionId(permissionId);
  }
}
