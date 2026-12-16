import { Type } from 'class-transformer';
import { IsBoolean,IsNumber,IsOptional,IsString,MaxLength,Min } from 'class-validator';
export class CreateServiceDto {
  @IsString() @MaxLength(120) name:string;
  @IsOptional() @IsString() description?:string;
  @Type(() => Number) @IsNumber({maxDecimalPlaces:2}) @Min(0) price:number;
  @Type(() => Number) @IsNumber({allowNaN:false,allowInfinity:false}) @Min(1) durationMinutes:number;
  @IsOptional() @IsBoolean() active?:boolean;
}
