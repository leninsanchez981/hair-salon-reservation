import { IsBoolean, IsEmail, IsOptional, IsString, MaxLength } from 'class-validator';
export class CreateEmployeeDto {
  @IsString() @MaxLength(150) fullName: string;
  @IsEmail() @MaxLength(150) email: string;
  @IsString() @MaxLength(20) phone: string;
  @IsOptional() @IsBoolean() active?: boolean;
}
