export interface PaymentRepository {
  findAll(): Promise<unknown[]>;
  findById(id: number): Promise<unknown | null>;
  findByReservationId(reservationId: number): Promise<unknown[]>;
  confirmPayment(id: number): Promise<unknown>;
  createBalancePayment(reservationId: number): Promise<unknown>;
  refundReservation(reservationId: number): Promise<unknown>;
}
