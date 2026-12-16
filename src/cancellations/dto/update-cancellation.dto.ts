import { IsOptional, IsString } from 'class-validator';

export class UpdateCancellationDto {
  @IsOptional() @IsString() resolutionDetails?: string;
}
