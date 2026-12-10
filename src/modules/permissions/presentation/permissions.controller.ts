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

import { CreatePermissionDto } from '../application/dto/create-permission.dto.js';
import { UpdatePermissionDto } from '../application/dto/update-permission.dto.js';

import { CreatePermissionUseCase } from '../application/use-cases/create-permission.use-case.js';
import { GetAllPermissionsUseCase } from '../application/use-cases/get-all-permissions.use-case.js';
import { GetPermissionByIdUseCase } from '../application/use-cases/get-permission-by-id.use-case.js';
import { UpdatePermissionUseCase } from '../application/use-cases/update-permission.use-case.js';
import { DeletePermissionUseCase } from '../application/use-cases/delete-permission.use-case.js';

@Controller('permissions')
export class PermissionsController {
  constructor(
    private readonly createPermissionUseCase: CreatePermissionUseCase,
    private readonly getAllPermissionsUseCase: GetAllPermissionsUseCase,
    private readonly getPermissionByIdUseCase: GetPermissionByIdUseCase,
    private readonly updatePermissionUseCase: UpdatePermissionUseCase,
    private readonly deletePermissionUseCase: DeletePermissionUseCase,
  ) {}

  @Post()
  async create(@Body() dto: CreatePermissionDto) {
    return this.createPermissionUseCase.execute(dto);
  }

  @Get()
  async findAll() {
    return this.getAllPermissionsUseCase.execute();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.getPermissionByIdUseCase.execute(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePermissionDto,
  ) {
    return this.updatePermissionUseCase.execute(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.deletePermissionUseCase.execute(id);

    return {
      message: 'Permiso eliminado correctamente',
    };
  }
}
