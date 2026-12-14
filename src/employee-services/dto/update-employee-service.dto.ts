import { PartialType } from '@nestjs/mapped-types';
import { CreateEmployeeServiceDto } from './create-employee-service.dto.js';

export class UpdateEmployeeServiceDto extends PartialType(CreateEmployeeServiceDto) {}
