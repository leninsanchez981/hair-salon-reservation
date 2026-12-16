import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { EmployeeServicesController } from './employee-services.controller.js';
import { EmployeeServicesService } from './employee-services.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [EmployeeServicesController],
  providers: [EmployeeServicesService],
})
export class EmployeeServicesModule {}
