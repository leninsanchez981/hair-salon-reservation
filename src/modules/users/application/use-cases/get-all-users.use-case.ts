import { Inject, Injectable } from '@nestjs/common';

import type {
  UserRepository,
} from '../ports/user.repository.js';

import { USER_REPOSITORY } from '../../users.tokens.js';

@Injectable()
export class GetAllUsersUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository,
  ) {}

  async execute() {
    return this.userRepository.findAll();
  }
}
