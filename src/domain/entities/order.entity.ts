export class Order {
  constructor(
    public id: string,
    public customerName: string,
    public total: number,
    public status: string,
  ) {}
}
