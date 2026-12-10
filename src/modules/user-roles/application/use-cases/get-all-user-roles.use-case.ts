import { Inject, Injectable } from '@nestjs/common';
import { USER_ROLE_REPOSITORY } from '../../user-roles.tokens.js';
import type { UserRoleRepository } from '../ports/user-role.repository.js';

@Injectable()
export class GetAllUserRolesUseCase {
  constructor(
    @Inject(USER_ROLE_REPOSITORY)
    private readonly userRoleRepository: UserRoleRepository,
  ) {}

  async execute() {
    return this.userRoleRepository.findAll();
  }
}