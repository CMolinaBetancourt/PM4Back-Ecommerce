import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { Users } from './entity/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Orders } from '../orders/entity/order.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Users, Orders])],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
