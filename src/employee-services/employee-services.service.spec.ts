import { PrismaService } from '../prisma/prisma.service.js';
import { Test, TestingModule } from '@nestjs/testing';
import { EmployeeServicesService } from './employee-services.service.js';

describe('EmployeeServicesService', () => {
  let service: EmployeeServicesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EmployeeServicesService,
      { provide: PrismaService, useValue: {} }
    ],
    }).compile();

    service = module.get<EmployeeServicesService>(EmployeeServicesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
