import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';

import { CreateUserUseCase } from './application/use-cases/create-user.use-case.js';
import { GetAllUsersUseCase } from './application/use-cases/get-all-users.use-case.js';
import { GetUserByIdUseCase } from './application/use-cases/get-user-by-id.use-case.js';
import { UpdateUserUseCase } from './application/use-cases/update-user.use-case.js';
import { DeleteUserUseCase } from './application/use-cases/delete-user.use-case.js';

import { PrismaUserRepository } from './infrastructure/prisma-user.repository.js';
import { BcryptPasswordHasher } from './infrastructure/bcrypt-password-hasher.js';
import { UsersController } from './presentation/users.controller.js';

import { USER_REPOSITORY, PASSWORD_HASHER } from './users.tokens.js';

@Module({
  controllers: [UsersController],
  providers: [
    PrismaService,
    CreateUserUseCase,
    GetAllUsersUseCase,
    GetUserByIdUseCase,
    UpdateUserUseCase,
    DeleteUserUseCase,
    {
      provide: USER_REPOSITORY,
      useClass: PrismaUserRepository,
    },
    {
      provide: PASSWORD_HASHER,
      useClass: BcryptPasswordHasher,
    },
  ],
  exports: [
    CreateUserUseCase,
    GetAllUsersUseCase,
    GetUserByIdUseCase,
    UpdateUserUseCase,
    DeleteUserUseCase,
  ],
})
export class UsersModule {}
