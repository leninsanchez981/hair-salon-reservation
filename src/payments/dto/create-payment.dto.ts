import { Type } from 'class-transformer';
import { IsIn, IsInt, IsNumber, Min } from 'class-validator';

export class CreatePaymentDto {
  @Type(() => Number) @IsInt() @Min(1) reservationId: number;
  @Type(() => Number) @IsNumber({ maxDecimalPlaces: 2 }) @Min(0.01) amount: number;
  @IsIn(['DEPOSIT', 'BALANCE', 'REFUND'])
  paymentType: 'DEPOSIT' | 'BALANCE' | 'REFUND';
}
