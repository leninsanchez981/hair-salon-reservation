import {
  Inject,
  Injectable,
  ConflictException,
} from '@nestjs/common';

import { CreateUserDto } from '../dto/create-user.dto.js';

import type {
  UserRepository,
} from '../ports/user.repository.js';

import type {
  PasswordHasher,
} from '../ports/password-hasher.js';

import {
  USER_REPOSITORY,
  PASSWORD_HASHER,
} from '../../users.tokens.js';

@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository,

    @Inject(PASSWORD_HASHER)
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async execute(dto: CreateUserDto) {
    
    const existingUser = await this.userRepository.findByEmail(
      dto.email,
    );

    if (existingUser) {
      throw new ConflictException(
        'El correo ya está registrado',
      );
    }

    // Proteger la contraseña mediante hash
    const passwordHash = await this.passwordHasher.hash(
      dto.password,
    );


    return this.userRepository.create({
      fullName: dto.fullName,
      email: dto.email,
      passwordHash,
      phone: dto.phone ?? null,
    });
  }
}
