import { Inject, Injectable } from '@nestjs/common';
import { USER_ROLE_REPOSITORY } from '../../user-roles.tokens.js';
import type { UserRoleRepository } from '../ports/user-role.repository.js';
import { GetRoleByIdUseCase } from '../../../roles/application/use-cases/get-role-by-id.use-case.js';

@Injectable()
export class GetRoleUsersUseCase {
  constructor(
    @Inject(USER_ROLE_REPOSITORY)
    private readonly userRoleRepository: UserRoleRepository,
    private readonly getRoleByIdUseCase: GetRoleByIdUseCase,
  ) {}

  async execute(roleId: number) {
    await this.getRoleByIdUseCase.execute(roleId);
    return this.userRoleRepository.findByRoleId(roleId);
  }
}