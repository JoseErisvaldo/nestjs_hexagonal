import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { OrderTypeOrmEntity } from '../database/order.typeorm.entity';

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'postgres',
  database: 'webhookdb',
  entities: [OrderTypeOrmEntity],
  synchronize: true, // cuidado em produção
};
