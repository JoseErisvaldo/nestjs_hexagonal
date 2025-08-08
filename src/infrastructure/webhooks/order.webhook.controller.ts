import { Controller, Post, Body, Headers } from '@nestjs/common';
import { OrderRepositoryImpl } from '../database/order.repository.impl';
import { ProcessOrderUseCase } from '../../application/use-cases/process-order.usecase';
import { OrderCreatedDto } from '../../application/dto/order-created.dto';

@Controller('webhooks/orders')
export class OrderWebhookController {
  constructor(private readonly repo: OrderRepositoryImpl) {}

  @Post('created')
  async handleOrderCreated(
    @Body() body: OrderCreatedDto,
    @Headers('x-webhook-signature') signature: string,
  ) {
    // (Opcional) Verificar assinatura para validar a origem
    console.log('Webhook signature:', signature);

    const useCase = new ProcessOrderUseCase(this.repo);
    return useCase.execute(body);
  }
}
