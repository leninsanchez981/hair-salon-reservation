import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';

import { AssignRoleDto } from '../application/dto/assign-role.dto.js';
import { AssignRoleUseCase } from '../application/use-cases/assign-role.use-case.js';
import { GetAllUserRolesUseCase } from '../application/use-cases/get-all-user-roles.use-case.js';
import { GetUserRolesUseCase } from '../application/use-cases/get-user-roles.use-case.js';
import { GetRoleUsersUseCase } from '../application/use-cases/get-role-users.use-case.js';
import { RemoveRoleFromUserUseCase } from '../application/use-cases/remove-role-from-user.use-case.js';

@Controller('user-roles')
export class UserRolesController {
  constructor(
    private readonly assignRoleUseCase: AssignRoleUseCase,
    private readonly getAllUserRolesUseCase: GetAllUserRolesUseCase,
    private readonly getUserRolesUseCase: GetUserRolesUseCase,
    private readonly getRoleUsersUseCase: GetRoleUsersUseCase,
    private readonly removeRoleFromUserUseCase: RemoveRoleFromUserUseCase,
  ) {}

  @Post()
  assign(@Body() dto: AssignRoleDto) {
    return this.assignRoleUseCase.execute(dto);
  }

  @Get()
  findAll() {
    return this.getAllUserRolesUseCase.execute();
  }

  @Get('user/:userId')
  findByUser(@Param('userId', ParseIntPipe) userId: number) {
    return this.getUserRolesUseCase.execute(userId);
  }

  @Get('role/:roleId')
  findByRole(@Param('roleId', ParseIntPipe) roleId: number) {
    return this.getRoleUsersUseCase.execute(roleId);
  }

  @Delete('user/:userId/role/:roleId')
  remove(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('roleId', ParseIntPipe) roleId: number,
  ) {
    return this.removeRoleFromUserUseCase.execute(userId, roleId);
  }
}