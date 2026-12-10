import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '../../../prisma/prisma.service.js';

import type {
  UserRepository,
  CreateUserData,
} from '../application/ports/user.repository.js';

import { User } from '../domain/entities/user.entity.js';

@Injectable()
export class PrismaUserRepository implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateUserData): Promise<User> {
    const user = await this.prisma.user.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        passwordHash: data.passwordHash,
        phone: data.phone,
      },
    });

    return this.toDomain(user);
  }

  async findAll(): Promise<User[]> {
    const users = await this.prisma.user.findMany({
      where: { deletedAt: null },
      orderBy: { id: 'asc' },
    });

    return users.map((user) => this.toDomain(user));
  }

  async findById(id: number): Promise<User | null> {
    const user = await this.prisma.user.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    return user ? this.toDomain(user) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.prisma.user.findFirst({
      where: {
        email,
        deletedAt: null,
      },
    });

    return user ? this.toDomain(user) : null;
  }

  async update(
    id: number,
    data: Partial<User>,
  ): Promise<User> {
    const existingUser = await this.findById(id);

    if (!existingUser) {
      throw new NotFoundException('Usuario no encontrado');
    }

    const user = await this.prisma.user.update({
      where: { id },
      data: {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        updatedAt: new Date(),
      },
    });

    return this.toDomain(user);
  }

  async softDelete(id: number): Promise<void> {
    const existingUser = await this.findById(id);

    if (!existingUser) {
      throw new NotFoundException('Usuario no encontrado');
    }

    await this.prisma.user.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });
  }

  private toDomain(user: {
    id: number;
    fullName: string;
    email: string;
    passwordHash: string;
    phone: string | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
  }): User {
    return new User(
      user.id,
      user.fullName,
      user.email,
      user.passwordHash,
      user.phone,
      user.createdAt,
      user.updatedAt,
      user.deletedAt,
    );
  }
}
