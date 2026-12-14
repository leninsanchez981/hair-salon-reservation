import { RolePermission } from '../../domain/entities/role-permission.entity.js';

export interface RolePermissionRepository {
  create(roleId: number, permissionId: number): Promise<RolePermission>;
  findAll(): Promise<RolePermission[]>;
  findByRoleId(roleId: number): Promise<RolePermission[]>;
  findByPermissionId(permissionId: number): Promise<RolePermission[]>;
  findByRoleAndPermission(roleId: number, permissionId: number): Promise<RolePermission | null>;
  delete(roleId: number, permissionId: number): Promise<void>;
}
