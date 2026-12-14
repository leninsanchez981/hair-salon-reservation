import { IsEnum, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export enum CancellationResolutionDto {
  RESCHEDULE = 'RESCHEDULE',
  REFUND = 'REFUND',
}

export class CreateCancellationDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  reason!: string;

  @IsEnum(CancellationResolutionDto)
  resolutionType!: CancellationResolutionDto;

  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  resolutionDetails!: string;
}
