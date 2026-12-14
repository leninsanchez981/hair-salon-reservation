import { IsInt, IsPositive } from 'class-validator';

export class AssignPermissionDto {
  @IsInt()
  @IsPositive()
  roleId: number;

  @IsInt()
  @IsPositive()
  permissionId: number;
}
