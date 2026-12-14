import { IsInt, IsPositive } from 'class-validator';

export class AssignServiceDto {
  @IsInt()
  @IsPositive()
  employeeId!: number;

  @IsInt()
  @IsPositive()
  serviceId!: number;
}
