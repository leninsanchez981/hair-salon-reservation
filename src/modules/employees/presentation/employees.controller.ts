import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateEmployeeDto } from '../application/dto/create-employee.dto.js';
import { UpdateEmployeeDto } from '../application/dto/update-employee.dto.js';
import { CreateEmployeeUseCase } from '../application/use-cases/create-employee.use-case.js';
import { GetAllEmployeesUseCase } from '../application/use-cases/get-all-employees.use-case.js';
import { GetEmployeeByIdUseCase } from '../application/use-cases/get-employee-by-id.use-case.js';
import { UpdateEmployeeUseCase } from '../application/use-cases/update-employee.use-case.js';
import { DeleteEmployeeUseCase } from '../application/use-cases/delete-employee.use-case.js';

@Controller('employees')
export class EmployeesController {
  constructor(
    private readonly createEmployee: CreateEmployeeUseCase,
    private readonly getAllEmployees: GetAllEmployeesUseCase,
    private readonly getEmployeeById: GetEmployeeByIdUseCase,
    private readonly updateEmployee: UpdateEmployeeUseCase,
    private readonly deleteEmployee: DeleteEmployeeUseCase,
  ) {}

  @Post()
  create(@Body() data: CreateEmployeeDto) {
    return this.createEmployee.execute(data);
  }

  @Get()
  findAll() {
    return this.getAllEmployees.execute();
  }

  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.getEmployeeById.execute(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateEmployeeDto,
  ) {
    return this.updateEmployee.execute(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.deleteEmployee.execute(id);
  }
}
