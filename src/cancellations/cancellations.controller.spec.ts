import { PrismaService } from '../prisma/prisma.service.js';
import { Test, TestingModule } from '@nestjs/testing';
import { CancellationsController } from './cancellations.controller.js';
import { CancellationsService } from './cancellations.service.js';

describe('CancellationsController', () => {
  let controller: CancellationsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CancellationsController],
      providers: [CancellationsService,
      { provide: PrismaService, useValue: {} }
    ],
    }).compile();

    controller = module.get<CancellationsController>(CancellationsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
