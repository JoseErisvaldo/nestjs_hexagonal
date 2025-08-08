import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderRepository } from '../../domain/repositories/order.repository';
import { Order } from '../../domain/entities/order.entity';
import { OrderTypeOrmEntity } from './order.typeorm.entity';

@Injectable()
export class OrderRepositoryImpl implements OrderRepository {
  constructor(
    @InjectRepository(OrderTypeOrmEntity)
    private readonly ormRepo: Repository<OrderTypeOrmEntity>,
  ) {}

  async save(order: Order): Promise<Order> {
    const entity = this.ormRepo.create(order);
    const saved = await this.ormRepo.save(entity);
    return new Order(
      saved.id,
      saved.customerName,
      Number(saved.total),
      saved.status,
    );
  }
}
