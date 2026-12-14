import {
  IsIn,
  IsInt,
  IsObject,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateAuditLogDto {
  @IsInt()
  @IsPositive()
  userId!: number;

  @IsString()
  @MaxLength(20)
  actorType!: string;

  @IsString()
  @MaxLength(100)
  tableName!: string;

  @IsInt()
  @IsPositive()
  recordId!: number;

  @IsIn(['INSERT', 'UPDATE', 'SOFT_DELETE'])
  action!: 'INSERT' | 'UPDATE' | 'SOFT_DELETE';

  @IsOptional()
  @IsObject()
  oldValues?: Record<string, unknown>;

  @IsOptional()
  @IsObject()
  newValues?: Record<string, unknown>;
}
