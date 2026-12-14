import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { CANCELLATION_REPOSITORY } from './cancellations.tokens.js';
import { CreateCancellationUseCase } from './application/use-cases/create-cancellation.use-case.js';
import { PrismaCancellationRepository } from './infrastructure/prisma-cancellation.repository.js';
import { CancellationsController } from './presentation/cancellations.controller.js';

@Module({
  controllers: [CancellationsController],
  providers: [
    PrismaService,
    CreateCancellationUseCase,
    PrismaCancellationRepository,
    {
      provide: CANCELLATION_REPOSITORY,
      useExisting: PrismaCancellationRepository,
    },
  ],
  exports: [CreateCancellationUseCase],
})
export class CancellationsModule {}
