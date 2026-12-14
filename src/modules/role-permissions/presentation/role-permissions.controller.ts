import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';

import { AssignPermissionDto } from '../application/dto/assign-permission.dto.js';
import { AssignPermissionUseCase } from '../application/use-cases/assign-permission.use-case.js';
import { GetAllRolePermissionsUseCase } from '../application/use-cases/get-all-role-permissions.use-case.js';
import { GetRolePermissionsUseCase } from '../application/use-cases/get-role-permissions.use-case.js';
import { GetPermissionRolesUseCase } from '../application/use-cases/get-permission-roles.use-case.js';
import { RemovePermissionUseCase } from '../application/use-cases/remove-permission.use-case.js';

@Controller('role-permissions')
export class RolePermissionsController {
  constructor(
    private readonly assignUseCase: AssignPermissionUseCase,
    private readonly getAllUseCase: GetAllRolePermissionsUseCase,
    private readonly getRoleUseCase: GetRolePermissionsUseCase,
    private readonly getPermissionUseCase: GetPermissionRolesUseCase,
    private readonly removeUseCase: RemovePermissionUseCase,
  ) {}

  @Post()
  assign(@Body() dto: AssignPermissionDto) {
    return this.assignUseCase.execute(dto);
  }

  @Get()
  findAll() {
    return this.getAllUseCase.execute();
  }

  @Get('role/:roleId')
  findByRole(@Param('roleId', ParseIntPipe) roleId: number) {
    return this.getRoleUseCase.execute(roleId);
  }

  @Get('permission/:permissionId')
  findByPermission(@Param('permissionId', ParseIntPipe) permissionId: number) {
    return this.getPermissionUseCase.execute(permissionId);
  }

  @Delete('role/:roleId/permission/:permissionId')
  remove(
    @Param('roleId', ParseIntPipe) roleId: number,
    @Param('permissionId', ParseIntPipe) permissionId: number,
  ) {
    return this.removeUseCase.execute(roleId, permissionId);
  }
}
