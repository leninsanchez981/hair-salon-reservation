import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { ServicesController } from './presentation/services.controller.js';
import { PrismaServiceRepository } from './infrastructure/prisma-service.repository.js';
import { SERVICE_REPOSITORY } from './services.tokens.js';
import { CreateServiceUseCase } from './application/use-cases/create-service.use-case.js';
import { GetAllServicesUseCase } from './application/use-cases/get-all-services.use-case.js';
import { GetServiceByIdUseCase } from './application/use-cases/get-service-by-id.use-case.js';
import { UpdateServiceUseCase } from './application/use-cases/update-service.use-case.js';
import { DeleteServiceUseCase } from './application/use-cases/delete-service.use-case.js';

@Module({
  controllers: [ServicesController],
  providers: [
    PrismaService,
    {
      provide: SERVICE_REPOSITORY,
      useClass: PrismaServiceRepository,
    },
    CreateServiceUseCase,
    GetAllServicesUseCase,
    GetServiceByIdUseCase,
    UpdateServiceUseCase,
    DeleteServiceUseCase,
  ],
  exports: [GetServiceByIdUseCase],
})
export class ServicesModule {}
