import { Module } from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';

import { CreateRoleUseCase } from './application/use-cases/create-role.use-case.js';
import { GetAllRolesUseCase } from './application/use-cases/get-all-roles.use-case.js';
import { GetRoleByIdUseCase } from './application/use-cases/get-role-by-id.use-case.js';
import { UpdateRoleUseCase } from './application/use-cases/update-role.use-case.js';
import { DeleteRoleUseCase } from './application/use-cases/delete-role.use-case.js';

import { PrismaRoleRepository } from './infrastructure/prisma-role.repository.js';
import { RolesController } from './presentation/roles.controller.js';

import { ROLE_REPOSITORY } from './roles.tokens.js';

@Module({
  controllers: [RolesController],
  providers: [
    PrismaService,
    CreateRoleUseCase,
    GetAllRolesUseCase,
    GetRoleByIdUseCase,
    UpdateRoleUseCase,
    DeleteRoleUseCase,
    {
      provide: ROLE_REPOSITORY,
      useClass: PrismaRoleRepository,
    },
  ],
  exports: [
    CreateRoleUseCase,
    GetAllRolesUseCase,
    GetRoleByIdUseCase,
    UpdateRoleUseCase,
    DeleteRoleUseCase,
  ],
})
export class RolesModule {}
