import { Type } from 'class-transformer';
import { IsDate, IsInt, Min } from 'class-validator';

export class CreateReservationDto {
  @Type(() => Number) @IsInt() @Min(1) userId: number;
  @Type(() => Number) @IsInt() @Min(1) employeeId: number;
  @Type(() => Number) @IsInt() @Min(1) serviceId: number;
  @Type(() => Date) @IsDate() startAt: Date;
}
