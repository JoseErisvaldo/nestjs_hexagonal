import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('orders')
export class OrderTypeOrmEntity {
  @PrimaryColumn()
  id: string;

  @Column()
  customerName: string;

  @Column('decimal')
  total: number;

  @Column()
  status: string;
}
