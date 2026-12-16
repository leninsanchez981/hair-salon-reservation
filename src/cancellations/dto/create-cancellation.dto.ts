import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CreateCancellationDto {
  @Type(() => Number) @IsInt() @Min(1) reservationId: number;
  @IsString() reason: string;
  @IsIn(['RESCHEDULE', 'REFUND'])
  resolutionType: 'RESCHEDULE' | 'REFUND';
  @IsOptional() @IsString() resolutionDetails?: string;
}
