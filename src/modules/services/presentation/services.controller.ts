import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateServiceDto } from '../application/dto/create-service.dto.js';
import { UpdateServiceDto } from '../application/dto/update-service.dto.js';
import { CreateServiceUseCase } from '../application/use-cases/create-service.use-case.js';
import { GetAllServicesUseCase } from '../application/use-cases/get-all-services.use-case.js';
import { GetServiceByIdUseCase } from '../application/use-cases/get-service-by-id.use-case.js';
import { UpdateServiceUseCase } from '../application/use-cases/update-service.use-case.js';
import { DeleteServiceUseCase } from '../application/use-cases/delete-service.use-case.js';

@Controller('services')
export class ServicesController {
  constructor(
    private readonly createService: CreateServiceUseCase,
    private readonly getAllServices: GetAllServicesUseCase,
    private readonly getServiceById: GetServiceByIdUseCase,
    private readonly updateService: UpdateServiceUseCase,
    private readonly deleteService: DeleteServiceUseCase,
  ) {}

  @Post()
  create(@Body() data: CreateServiceDto) {
    return this.createService.execute(data);
  }

  @Get()
  findAll() {
    return this.getAllServices.execute();
  }

  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) {
    return this.getServiceById.execute(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateServiceDto,
  ) {
    return this.updateService.execute(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.deleteService.execute(id);
  }
}
