import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmConfig } from './infrastructure/persistence/typeorm.config';
import { OrderTypeOrmEntity } from './infrastructure/database/order.typeorm.entity';
import { OrderRepositoryImpl } from './infrastructure/database/order.repository.impl';
import { OrderWebhookController } from './infrastructure/webhooks/order.webhook.controller';

@Module({
  imports: [
    TypeOrmModule.forRoot(typeOrmConfig),
    TypeOrmModule.forFeature([OrderTypeOrmEntity]),
  ],
  controllers: [OrderWebhookController],
  providers: [OrderRepositoryImpl],
})
export class AppModule {}
