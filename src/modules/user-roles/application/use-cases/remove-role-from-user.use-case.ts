import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { USER_ROLE_REPOSITORY } from '../../user-roles.tokens.js';
import type { UserRoleRepository } from '../ports/user-role.repository.js';
import { GetUserByIdUseCase } from '../../../users/application/use-cases/get-user-by-id.use-case.js';
import { GetRoleByIdUseCase } from '../../../roles/application/use-cases/get-role-by-id.use-case.js';

@Injectable()
export class RemoveRoleFromUserUseCase {
  constructor(
    @Inject(USER_ROLE_REPOSITORY)
    private readonly userRoleRepository: UserRoleRepository,
    private readonly getUserByIdUseCase: GetUserByIdUseCase,
    private readonly getRoleByIdUseCase: GetRoleByIdUseCase,
  ) {}

  async execute(userId: number, roleId: number) {
    await this.getUserByIdUseCase.execute(userId);
    await this.getRoleByIdUseCase.execute(roleId);

    const assignment = await this.userRoleRepository.findByUserAndRole(
      userId,
      roleId,
    );

    if (!assignment) {
      throw new NotFoundException('El usuario no tiene asignado ese rol');
    }

    await this.userRoleRepository.delete(userId, roleId);

    return { message: 'Rol retirado del usuario correctamente' };
  }
}