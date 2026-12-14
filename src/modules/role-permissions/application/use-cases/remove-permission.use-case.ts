import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ROLE_PERMISSION_REPOSITORY } from '../../role-permissions.tokens.js';
import type { RolePermissionRepository } from '../ports/role-permission.repository.js';
import { GetRoleByIdUseCase } from '../../../roles/application/use-cases/get-role-by-id.use-case.js';
import { GetPermissionByIdUseCase } from '../../../permissions/application/use-cases/get-permission-by-id.use-case.js';

@Injectable()
export class RemovePermissionUseCase {
  constructor(
    @Inject(ROLE_PERMISSION_REPOSITORY)
    private readonly repository: RolePermissionRepository,
    private readonly getRoleById: GetRoleByIdUseCase,
    private readonly getPermissionById: GetPermissionByIdUseCase,
  ) {}

  async execute(roleId: number, permissionId: number) {
    await this.getRoleById.execute(roleId);
    await this.getPermissionById.execute(permissionId);

    const assignment = await this.repository.findByRoleAndPermission(
      roleId,
      permissionId,
    );

    if (!assignment) {
      throw new NotFoundException('El permiso no está asignado a este rol');
    }

    await this.repository.delete(roleId, permissionId);

    return { message: 'Permiso retirado del rol correctamente' };
  }
}
