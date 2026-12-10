import {
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import type { UserRepository } from '../ports/user.repository.js';
import { USER_REPOSITORY } from '../../users.tokens.js';

@Injectable()
export class DeleteUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository,
  ) {}

  async execute(id: number): Promise<void> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    await this.userRepository.softDelete(id);
  }
}
