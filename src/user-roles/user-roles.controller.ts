import { Body,Controller,Delete,Get,Param,ParseIntPipe,Post } from '@nestjs/common';
import { UserRolesService } from './user-roles.service.js';
import { CreateUserRoleDto } from './dto/create-user-role.dto.js';
@Controller('user-roles')
export class UserRolesController {
  constructor(private readonly service:UserRolesService) {}
  @Get() findAll() { return this.service.findAll(); }
  @Post() create(@Body() dto:CreateUserRoleDto) { return this.service.create(dto); }
  @Delete(':userId/:roleId') remove(@Param('userId',ParseIntPipe) userId:number,@Param('roleId',ParseIntPipe) roleId:number) { return this.service.remove(userId,roleId); }
}
