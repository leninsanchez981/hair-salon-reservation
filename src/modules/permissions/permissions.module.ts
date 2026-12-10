import { Module } from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';

import { CreatePermissionUseCase } from './application/use-cases/create-permission.use-case.js';
import { GetAllPermissionsUseCase } from './application/use-cases/get-all-permissions.use-case.js';
import { GetPermissionByIdUseCase } from './application/use-cases/get-permission-by-id.use-case.js';
import { UpdatePermissionUseCase } from './application/use-cases/update-permission.use-case.js';
import { DeletePermissionUseCase } from './application/use-cases/delete-permission.use-case.js';

import { PrismaPermissionRepository } from './infrastructure/prisma-permission.repository.js';
import { PermissionsController } from './presentation/permissions.controller.js';

import { PERMISSION_REPOSITORY } from './permissions.tokens.js';

@Module({
  controllers: [PermissionsController],
  providers: [
    PrismaService,
    CreatePermissionUseCase,
    GetAllPermissionsUseCase,
    GetPermissionByIdUseCase,
    UpdatePermissionUseCase,
    DeletePermissionUseCase,
    {
      provide: PERMISSION_REPOSITORY,
      useClass: PrismaPermissionRepository,
    },
  ],
  exports: [
    CreatePermissionUseCase,
    GetAllPermissionsUseCase,
    GetPermissionByIdUseCase,
    UpdatePermissionUseCase,
    DeletePermissionUseCase,
  ],
})
export class PermissionsModule {}
