import { Body,Controller,Delete,Get,Param,ParseIntPipe,Post } from '@nestjs/common';
import { EmployeeServicesService } from './employee-services.service.js';
import { CreateEmployeeServiceDto } from './dto/create-employee-service.dto.js';
@Controller('employee-services')
export class EmployeeServicesController {
  constructor(private readonly service:EmployeeServicesService) {}
  @Get() findAll() { return this.service.findAll(); }
  @Post() create(@Body() dto:CreateEmployeeServiceDto) { return this.service.create(dto); }
  @Delete(':employeeId/:serviceId') remove(@Param('employeeId',ParseIntPipe) employeeId:number,@Param('serviceId',ParseIntPipe) serviceId:number) { return this.service.remove(employeeId,serviceId); }
}
