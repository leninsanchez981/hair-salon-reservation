import { CreateServiceDto } from '../dto/create-service.dto.js';
import { UpdateServiceDto } from '../dto/update-service.dto.js';
import { Service } from '../../domain/entities/service.entity.js';

export interface ServiceRepository {
  create(data: CreateServiceDto): Promise<Service>;
  findAll(): Promise<Service[]>;
  findById(id: number): Promise<Service | null>;
  update(id: number, data: UpdateServiceDto): Promise<Service>;
  softDelete(id: number): Promise<void>;
}
