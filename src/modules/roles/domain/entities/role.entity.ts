export class Role {
  constructor(
    public readonly id: number,
    public name: string,
    public description: string | null,
    public readonly createdAt: Date,
    public updatedAt: Date,
    public deletedAt: Date | null,
  ) {}
}
