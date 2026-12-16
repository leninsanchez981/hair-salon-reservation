import { Body,Controller,Delete,Get,Param,ParseIntPipe,Patch,Post } from '@nestjs/common';
import { PermissionsService } from './permissions.service.js';
import { CreatePermissionDto } from './dto/create-permission.dto.js';
import { UpdatePermissionDto } from './dto/update-permission.dto.js';
@Controller('permissions')
export class PermissionsController {
  constructor(private readonly service:PermissionsService) {}
  @Post() create(@Body() dto:CreatePermissionDto) { return this.service.create(dto); }
  @Get() findAll() { return this.service.findAll(); }
  @Get(':id') findOne(@Param('id',ParseIntPipe) id:number) { return this.service.findOne(id); }
  @Patch(':id') update(@Param('id',ParseIntPipe) id:number,@Body() dto:UpdatePermissionDto) { return this.service.update(id,dto); }
  @Delete(':id') remove(@Param('id',ParseIntPipe) id:number) { return this.service.remove(id); }
}
