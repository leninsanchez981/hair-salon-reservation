import { IsIn } from 'class-validator';

export class UpdatePaymentDto {
  @IsIn(['PENDING', 'PAID', 'REFUNDED'])
  paymentStatus: 'PENDING' | 'PAID' | 'REFUNDED';
}
