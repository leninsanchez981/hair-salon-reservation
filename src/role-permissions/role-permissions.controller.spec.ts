import { PrismaService } from '../prisma/prisma.service.js';
import { Test, TestingModule } from '@nestjs/testing';
import { RolePermissionsController } from './role-permissions.controller.js';
import { RolePermissionsService } from './role-permissions.service.js';

describe('RolePermissionsController', () => {
  let controller: RolePermissionsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RolePermissionsController],
      providers: [RolePermissionsService,
      { provide: PrismaService, useValue: {} }
    ],
    }).compile();

    controller = module.get<RolePermissionsController>(RolePermissionsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
