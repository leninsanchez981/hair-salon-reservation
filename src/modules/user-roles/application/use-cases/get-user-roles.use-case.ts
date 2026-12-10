import { Inject, Injectable } from '@nestjs/common';
import { USER_ROLE_REPOSITORY } from '../../user-roles.tokens.js';
import type { UserRoleRepository } from '../ports/user-role.repository.js';
import { GetUserByIdUseCase } from '../../../users/application/use-cases/get-user-by-id.use-case.js';

@Injectable()
export class GetUserRolesUseCase {
  constructor(
    @Inject(USER_ROLE_REPOSITORY)
    private readonly userRoleRepository: UserRoleRepository,
    private readonly getUserByIdUseCase: GetUserByIdUseCase,
  ) {}

  async execute(userId: number) {
    await this.getUserByIdUseCase.execute(userId);
    return this.userRoleRepository.findByUserId(userId);
  }
}