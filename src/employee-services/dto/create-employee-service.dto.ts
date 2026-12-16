import { Type } from 'class-transformer';
import { IsInt,Min } from 'class-validator';
export class CreateEmployeeServiceDto {
  @Type(() => Number) @IsInt() @Min(1) employeeId:number;
  @Type(() => Number) @IsInt() @Min(1) serviceId:number;
}
