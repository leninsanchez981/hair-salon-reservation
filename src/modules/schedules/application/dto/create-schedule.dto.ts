import { IsInt, IsString, Matches, Max, Min } from 'class-validator';

export class CreateScheduleDto {
  @IsInt()
  @IsInt()
  @Min(1)
  employeeId: number;

  @IsInt()
  @Min(0)
  @Max(6)
  dayOfWeek: number;

  @IsString()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
  startTime: string;

  @IsString()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
  endTime: string;
}
