import { Permission } from '../../domain/entities/permission.entity.js';

export interface CreatePermissionData {
  name: string;
  description: string | null;
}

export interface PermissionRepository {
  create(data: CreatePermissionData): Promise<Permission>;
  findAll(): Promise<Permission[]>;
  findById(id: number): Promise<Permission | null>;
  findByName(name: string): Promise<Permission | null>;
  update(id: number, data: Partial<Permission>): Promise<Permission>;
  softDelete(id: number): Promise<void>;
}
