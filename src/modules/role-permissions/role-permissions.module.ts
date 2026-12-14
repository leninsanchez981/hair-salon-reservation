import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { RolesModule } from '../roles/roles.module.js';
import { PermissionsModule } from '../permissions/permissions.module.js';

import { ROLE_PERMISSION_REPOSITORY } from './role-permissions.tokens.js';
import { PrismaRolePermissionRepository } from './infrastructure/prisma-role-permission.repository.js';
import { RolePermissionsController } from './presentation/role-permissions.controller.js';

import { AssignPermissionUseCase } from './application/use-cases/assign-permission.use-case.js';
import { GetAllRolePermissionsUseCase } from './application/use-cases/get-all-role-permissions.use-case.js';
import { GetRolePermissionsUseCase } from './application/use-cases/get-role-permissions.use-case.js';
import { GetPermissionRolesUseCase } from './application/use-cases/get-permission-roles.use-case.js';
import { RemovePermissionUseCase } from './application/use-cases/remove-permission.use-case.js';

@Module({
  imports: [RolesModule, PermissionsModule],
  controllers: [RolePermissionsController],
  providers: [
    PrismaService,
    {
      provide: ROLE_PERMISSION_REPOSITORY,
      useClass: PrismaRolePermissionRepository,
    },
    AssignPermissionUseCase,
    GetAllRolePermissionsUseCase,
    GetRolePermissionsUseCase,
    GetPermissionRolesUseCase,
    RemovePermissionUseCase,
  ],
})
export class RolePermissionsModule {}
