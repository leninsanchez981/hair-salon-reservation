import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { AssignServiceDto } from '../application/dto/assign-service.dto.js';
import { AssignServiceUseCase } from '../application/use-cases/assign-service.use-case.js';
import { GetAllEmployeeServicesUseCase } from '../application/use-cases/get-all-employee-services.use-case.js';
import { GetEmployeeServicesUseCase } from '../application/use-cases/get-employee-services.use-case.js';
import { GetServiceEmployeesUseCase } from '../application/use-cases/get-service-employees.use-case.js';
import { RemoveServiceUseCase } from '../application/use-cases/remove-service.use-case.js';

@Controller('employee-services')
export class EmployeeServicesController {
  constructor(
    private readonly assignService: AssignServiceUseCase,
    private readonly getAll: GetAllEmployeeServicesUseCase,
    private readonly getByEmployee: GetEmployeeServicesUseCase,
    private readonly getByService: GetServiceEmployeesUseCase,
    private readonly removeService: RemoveServiceUseCase,
  ) {}

  @Post()
  assign(@Body() dto: AssignServiceDto) {
    return this.assignService.execute(dto.employeeId, dto.serviceId);
  }

  @Get()
  findAll() {
    return this.getAll.execute();
  }

  @Get('employee/:employeeId')
  findByEmployee(@Param('employeeId', ParseIntPipe) employeeId: number) {
    return this.getByEmployee.execute(employeeId);
  }

  @Get('service/:serviceId')
  findByService(@Param('serviceId', ParseIntPipe) serviceId: number) {
    return this.getByService.execute(serviceId);
  }

  @Delete('employee/:employeeId/service/:serviceId')
  remove(
    @Param('employeeId', ParseIntPipe) employeeId: number,
    @Param('serviceId', ParseIntPipe) serviceId: number,
  ) {
    return this.removeService.execute(employeeId, serviceId);
  }
}
