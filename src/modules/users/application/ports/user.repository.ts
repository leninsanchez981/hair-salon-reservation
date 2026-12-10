import { User } from '../../domain/entities/user.entity.js';

export interface CreateUserData {
  fullName: string;
  email: string;
  passwordHash: string;
  phone: string | null;
}

export interface UserRepository {
  create(data: CreateUserData): Promise<User>;

  findAll(): Promise<User[]>;

  findById(id: number): Promise<User | null>;

  findByEmail(email: string): Promise<User | null>;

  update(id: number, user: Partial<User>): Promise<User>;

  softDelete(id: number): Promise<void>;
}
