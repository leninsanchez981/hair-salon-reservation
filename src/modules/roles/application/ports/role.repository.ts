import { Role } from '../../domain/entities/role.entity.js';

export interface CreateRoleData {
  name: string;
  description: string | null;
}

export interface RoleRepository {
  create(data: CreateRoleData): Promise<Role>;
  findAll(): Promise<Role[]>;
  findById(id: number): Promise<Role | null>;
  findByName(name: string): Promise<Role | null>;
  update(id: number, data: Partial<Role>): Promise<Role>;
  softDelete(id: number): Promise<void>;
}
