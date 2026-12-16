import { PrismaService } from '../prisma/prisma.service.js';
import { Test, TestingModule } from '@nestjs/testing';
import { EmployeeServicesController } from './employee-services.controller.js';
import { EmployeeServicesService } from './employee-services.service.js';

describe('EmployeeServicesController', () => {
  let controller: EmployeeServicesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EmployeeServicesController],
      providers: [EmployeeServicesService,
      { provide: PrismaService, useValue: {} }
    ],
    }).compile();

    controller = module.get<EmployeeServicesController>(EmployeeServicesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
