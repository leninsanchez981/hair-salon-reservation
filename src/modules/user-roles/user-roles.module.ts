import { Module } from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';
import { UsersModule } from '../users/users.module.js';
import { RolesModule } from '../roles/roles.module.js';

import { USER_ROLE_REPOSITORY } from './user-roles.tokens.js';
import { PrismaUserRoleRepository } from './infrastructure/prisma-user-role.repository.js';
import { UserRolesController } from './presentation/user-roles.controller.js';

import { AssignRoleUseCase } from './application/use-cases/assign-role.use-case.js';
import { GetAllUserRolesUseCase } from './application/use-cases/get-all-user-roles.use-case.js';
import { GetUserRolesUseCase } from './application/use-cases/get-user-roles.use-case.js';
import { GetRoleUsersUseCase } from './application/use-cases/get-role-users.use-case.js';
import { RemoveRoleFromUserUseCase } from './application/use-cases/remove-role-from-user.use-case.js';

@Module({
  imports: [UsersModule, RolesModule],
  controllers: [UserRolesController],
  providers: [
    PrismaService,
    {
      provide: USER_ROLE_REPOSITORY,
      useClass: PrismaUserRoleRepository,
    },
    AssignRoleUseCase,
    GetAllUserRolesUseCase,
    GetUserRolesUseCase,
    GetRoleUsersUseCase,
    RemoveRoleFromUserUseCase,
  ],
  exports: [],
})
export class UserRolesModule {}