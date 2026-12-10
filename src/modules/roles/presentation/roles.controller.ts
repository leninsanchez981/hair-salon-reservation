import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Delete,
} from '@nestjs/common';

import { CreateRoleDto } from '../application/dto/create-role.dto.js';
import { UpdateRoleDto } from '../application/dto/update-role.dto.js';

import { CreateRoleUseCase } from '../application/use-cases/create-role.use-case.js';
import { GetAllRolesUseCase } from '../application/use-cases/get-all-roles.use-case.js';
import { GetRoleByIdUseCase } from '../application/use-cases/get-role-by-id.use-case.js';
import { UpdateRoleUseCase } from '../application/use-cases/update-role.use-case.js';
import { DeleteRoleUseCase } from '../application/use-cases/delete-role.use-case.js';

@Controller('roles')
export class RolesController {
  constructor(
    private readonly createRoleUseCase: CreateRoleUseCase,
    private readonly getAllRolesUseCase: GetAllRolesUseCase,
    private readonly getRoleByIdUseCase: GetRoleByIdUseCase,
    private readonly updateRoleUseCase: UpdateRoleUseCase,
    private readonly deleteRoleUseCase: DeleteRoleUseCase,
  ) {}

  @Post()
  async create(@Body() dto: CreateRoleDto) {
    return this.createRoleUseCase.execute(dto);
  }

  @Get()
  async findAll() {
    return this.getAllRolesUseCase.execute();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.getRoleByIdUseCase.execute(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateRoleDto,
  ) {
    return this.updateRoleUseCase.execute(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.deleteRoleUseCase.execute(id);

    return {
      message: 'Rol eliminado correctamente',
    };
  }
}
