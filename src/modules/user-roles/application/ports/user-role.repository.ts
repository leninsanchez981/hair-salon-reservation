import { UserRole } from '../../domain/entities/user-role.entity.js';

export interface UserRoleRepository {
  create(userId: number, roleId: number): Promise<UserRole>;

  findAll(): Promise<UserRole[]>;

  findByUserId(userId: number): Promise<UserRole[]>;

  findByRoleId(roleId: number): Promise<UserRole[]>;

  findByUserAndRole(
    userId: number,
    roleId: number,
  ): Promise<UserRole | null>;

  delete(userId: number, roleId: number): Promise<void>;
}
