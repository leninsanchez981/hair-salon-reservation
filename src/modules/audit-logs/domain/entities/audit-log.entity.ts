export class AuditLog {
  constructor(
    public readonly id: number,
    public readonly userId: number,
    public readonly actorType: string,
    public readonly tableName: string,
    public readonly recordId: number,
    public readonly action: string,
    public readonly oldValues: unknown,
    public readonly newValues: unknown,
    public readonly createdAt: Date,
  ) {}
}
