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

import { CreateUserDto } from '../application/dto/create-user.dto.js';
import { UpdateUserDto } from '../application/dto/update-user.dto.js';

import { CreateUserUseCase } from '../application/use-cases/create-user.use-case.js';
import { GetAllUsersUseCase } from '../application/use-cases/get-all-users.use-case.js';
import { GetUserByIdUseCase } from '../application/use-cases/get-user-by-id.use-case.js';
import { UpdateUserUseCase } from '../application/use-cases/update-user.use-case.js';
import { DeleteUserUseCase } from '../application/use-cases/delete-user.use-case.js';

@Controller('users')
export class UsersController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly getAllUsersUseCase: GetAllUsersUseCase,
    private readonly getUserByIdUseCase: GetUserByIdUseCase,
    private readonly updateUserUseCase: UpdateUserUseCase,
    private readonly deleteUserUseCase: DeleteUserUseCase,
  ) {}

  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    const user = await this.createUserUseCase.execute(createUserDto);
    const { passwordHash, ...safeUser } = user;
    return safeUser;
  }

  @Get()
  async findAll() {
    const users = await this.getAllUsersUseCase.execute();
    return users.map(({ passwordHash, ...safeUser }) => safeUser);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const user = await this.getUserByIdUseCase.execute(id);
    const { passwordHash, ...safeUser } = user;
    return safeUser;
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    const user = await this.updateUserUseCase.execute(id, updateUserDto);
    const { passwordHash, ...safeUser } = user;
    return safeUser;
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.deleteUserUseCase.execute(id);

    return {
      message: 'Usuario eliminado correctamente',
    };
  }
}
