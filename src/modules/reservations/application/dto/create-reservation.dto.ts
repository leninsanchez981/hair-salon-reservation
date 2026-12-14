import { IsDateString, IsInt, IsPositive } from 'class-validator';

export class CreateReservationDto {
  @IsInt()
  @IsPositive()
  userId!: number;

  @IsInt()
  @IsPositive()
  employeeId!: number;

  @IsInt()
  @IsPositive()
  serviceId!: number;

  @IsDateString()
  startAt!: string;
}
