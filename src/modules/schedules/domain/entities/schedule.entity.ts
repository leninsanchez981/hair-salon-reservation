export class ScheduleEntity {
  constructor(
    public readonly id: number,
    public readonly employeeId: number,
    public readonly dayOfWeek: number,
    public readonly startTime: string,
    public readonly endTime: string,
    public readonly active: boolean,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}
}
