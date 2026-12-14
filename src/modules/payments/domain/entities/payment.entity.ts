export class Payment {
  constructor(
    public readonly id: number,
    public readonly reservationId: number,
    public readonly amount: number,
    public readonly paymentType: string,
    public readonly paymentStatus: string,
    public readonly paidAt: Date | null,
    public readonly createdAt: Date,
  ) {}
}
