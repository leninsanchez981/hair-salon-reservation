import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { AssignPermissionDto } from '../dto/assign-permission.dto.js';
import { ROLE_PERMISSION_REPOSITORY } from '../../role-permissions.tokens.js';
import type { RolePermissionRepository } from '../ports/role-permission.repository.js';
import { GetRoleByIdUseCase } from '../../../roles/application/use-cases/get-role-by-id.use-case.js';
import { GetPermissionByIdUseCase } from '../../../permissions/application/use-cases/get-permission-by-id.use-case.js';

@Injectable()
export class AssignPermissionUseCase {
  constructor(
    @Inject(ROLE_PERMISSION_REPOSITORY)
    private readonly repository: RolePermissionRepository,
    private readonly getRoleById: GetRoleByIdUseCase,
    private readonly getPermissionById: GetPermissionByIdUseCase,
  ) {}

  async execute(dto: AssignPermissionDto) {
    await this.getRoleById.execute(dto.roleId);
    await this.getPermissionById.execute(dto.permissionId);

    const existing = await this.repository.findByRoleAndPermission(
      dto.roleId,
      dto.permissionId,
    );

    if (existing) {
      throw new ConflictException('El permiso ya está asignado a este rol');
    }

    return this.repository.create(dto.roleId, dto.permissionId);
  }
}
