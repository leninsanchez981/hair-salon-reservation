export class User {
  constructor(
    public readonly id: number,
    public fullName: string,
    public email: string,
    public passwordHash: string,
    public phone: string | null,
    public readonly createdAt: Date,
    public updatedAt: Date,
    public deletedAt: Date | null,
  ) {}
}
