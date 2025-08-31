import { Module } from '@nestjs/common';
import { Orders } from './entity/order.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdersService } from './orders.service';
import { OrdersController } from './order.controller';
import { Products } from '../products/entity/product.entity';
import { Users } from '../users/entity/user.entity';
import { OrderDetails } from './entity/orderDetails.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Orders, Products, Users, OrderDetails])],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}
