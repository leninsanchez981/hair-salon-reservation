import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { AssignRoleDto } from '../dto/assign-role.dto.js';
import { USER_ROLE_REPOSITORY } from '../../user-roles.tokens.js';
import type { UserRoleRepository } from '../ports/user-role.repository.js';
import { GetUserByIdUseCase } from '../../../users/application/use-cases/get-user-by-id.use-case.js';
import { GetRoleByIdUseCase } from '../../../roles/application/use-cases/get-role-by-id.use-case.js';

@Injectable()
export class AssignRoleUseCase {
  constructor(
    @Inject(USER_ROLE_REPOSITORY)
    private readonly userRoleRepository: UserRoleRepository,
    private readonly getUserByIdUseCase: GetUserByIdUseCase,
    private readonly getRoleByIdUseCase: GetRoleByIdUseCase,
  ) {}

  async execute(dto: AssignRoleDto) {
    await this.getUserByIdUseCase.execute(dto.userId);
    await this.getRoleByIdUseCase.execute(dto.roleId);

    const existing = await this.userRoleRepository.findByUserAndRole(
      dto.userId,
      dto.roleId,
    );

    if (existing) {
      throw new ConflictException('El usuario ya tiene asignado ese rol');
    }

    return this.userRoleRepository.create(dto.userId, dto.roleId);
  }
}