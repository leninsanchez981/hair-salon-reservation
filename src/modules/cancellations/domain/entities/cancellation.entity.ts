export class Cancellation {
  constructor(
    public readonly id: number,
    public readonly reservationId: number,
    public readonly reason: string,
    public readonly resolutionType: string,
    public readonly resolutionDetails: string,
    public readonly createdAt: Date,
  ) {}
}
