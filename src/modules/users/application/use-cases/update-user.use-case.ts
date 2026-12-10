import {
  Inject,
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { UpdateUserDto } from '../dto/update-user.dto.js';

import type {
  UserRepository,
} from '../ports/user.repository.js';

import { USER_REPOSITORY } from '../../users.tokens.js';

@Injectable()
export class UpdateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository,
  ) {}

  async execute(id: number, dto: UpdateUserDto) {
    const existingUser = await this.userRepository.findById(id);

    if (!existingUser) {
      throw new NotFoundException('Usuario no encontrado');
    }

    if (dto.email && dto.email !== existingUser.email) {
      const emailUser = await this.userRepository.findByEmail(dto.email);

      if (emailUser) {
        throw new ConflictException('El correo ya está registrado');
      }
    }

    return this.userRepository.update(id, {
      fullName: dto.fullName,
      email: dto.email,
      phone: dto.phone,
    });
  }
}
