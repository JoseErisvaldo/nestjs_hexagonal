import { OrderRepository } from '../../domain/repositories/order.repository';
import { OrderCreatedDto } from '../dto/order-created.dto';
import { Order } from '../../domain/entities/order.entity';

export class ProcessOrderUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(dto: OrderCreatedDto): Promise<Order> {
    const order = new Order(dto.id, dto.customerName, dto.total, dto.status);
    console.log('Processing order:', order);
    return this.orderRepository.save(order);
  }
}
