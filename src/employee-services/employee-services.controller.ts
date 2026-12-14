import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EmployeeServicesService } from './employee-services.service.js';
import { CreateEmployeeServiceDto } from './dto/create-employee-service.dto.js';
import { UpdateEmployeeServiceDto } from './dto/update-employee-service.dto.js';

@Controller('employee-services')
export class EmployeeServicesController {
  constructor(private readonly employeeServicesService: EmployeeServicesService) {}

  @Post()
  create(@Body() createEmployeeServiceDto: CreateEmployeeServiceDto) {
    return this.employeeServicesService.create(createEmployeeServiceDto);
  }

  @Get()
  findAll() {
    return this.employeeServicesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.employeeServicesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEmployeeServiceDto: UpdateEmployeeServiceDto) {
    return this.employeeServicesService.update(+id, updateEmployeeServiceDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.employeeServicesService.remove(+id);
  }
}
