import { Type } from 'class-transformer';
import { IsBoolean,IsDate,IsInt,IsOptional,Max,Min } from 'class-validator';
export class CreateScheduleDto {
  @Type(() => Number) @IsInt() @Min(1) employeeId:number;
  @Type(() => Number) @IsInt() @Min(0) @Max(6) dayOfWeek:number;
  @Type(() => Date) @IsDate() startTime:Date;
  @Type(() => Date) @IsDate() endTime:Date;
  @IsOptional() @IsBoolean() active?:boolean;
}
