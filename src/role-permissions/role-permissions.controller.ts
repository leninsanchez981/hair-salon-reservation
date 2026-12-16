import { Body,Controller,Delete,Get,Param,ParseIntPipe,Post } from '@nestjs/common';
import { RolePermissionsService } from './role-permissions.service.js';
import { CreateRolePermissionDto } from './dto/create-role-permission.dto.js';
@Controller('role-permissions')
export class RolePermissionsController {
  constructor(private readonly service:RolePermissionsService) {}
  @Get() findAll() { return this.service.findAll(); }
  @Post() create(@Body() dto:CreateRolePermissionDto) { return this.service.create(dto); }
  @Delete(':roleId/:permissionId') remove(@Param('roleId',ParseIntPipe) roleId:number,@Param('permissionId',ParseIntPipe) permissionId:number) { return this.service.remove(roleId,permissionId); }
}
