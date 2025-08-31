import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Orders, OrderStatus } from './entity/order.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Products } from '../products/entity/product.entity';
import { Users } from '../users/entity/user.entity';
import { OrderDetails } from './entity/orderDetails.entity';
import { CreateOrderDTO } from './dto/createOrder.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Orders)
    private readonly ordersRepository: Repository<Orders>,
    @InjectRepository(Products)
    private readonly productsRepository: Repository<Products>,
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
    @InjectRepository(OrderDetails)
    private readonly orderDetailsRepository: Repository<OrderDetails>,
  ) {}

  async getOrdersService() {
    return await this.ordersRepository.find();
  }

  async createOrderService(createOrderDTO: CreateOrderDTO) {
    const user = await this.usersRepository.findOneBy({
      id: createOrderDTO.userId,
    });
    if (!user) {
      throw new NotFoundException(
        `No user with this id ${createOrderDTO.userId} exists.`,
      );
    }
    const order = new Orders();
    order.user = user;
    order.date = new Date();

    const newOrder = await this.ordersRepository.save(order);

    let total = 0;

    const productsArray: Products[] = await Promise.all(
      createOrderDTO.products.map(async (element) => {
        const product: Products | null =
          await this.productsRepository.findOneBy({
            id: element?.id,
          });

        if (!product) {
          throw new NotFoundException('Product not found');
        }

        total += Number(product.price);

        await this.productsRepository.update(
          { id: product.id },
          { stock: product.stock - 1 },
        );

        return product;
      }),
    );

    const orderDetail = new OrderDetails();
    orderDetail.order = newOrder;
    orderDetail.price = Number(total.toFixed(2));
    orderDetail.product = productsArray;

    await this.orderDetailsRepository.save(orderDetail);

    return await this.ordersRepository.find({
      where: { id: newOrder.id },
      relations: {
        orderDetail: true,
      },
    });
  }

  async getOrderByIdService(id: string) {
    const order: Orders | null = await this.ordersRepository.findOne({
      where: { id },
      relations: {
        orderDetail: {
          product: true,
        },
      },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }

  async cancelOrderService(id: string) {
    const order = await this.ordersRepository.findOne({
      where: { id },
      relations: { orderDetail: { product: true } },
    });

    if (!order) {
      throw new NotFoundException(`Order ${id} not found`);
    }

    if (order.status === OrderStatus.CANCELLED) {
      throw new BadRequestException(`Order ${id} is already cancelled`);
    }

    await this.ordersRepository.update(
      { id },
      { status: OrderStatus.CANCELLED },
    );

    if (order.orderDetail?.product?.length > 0) {
      for (const product of order.orderDetail.product) {
        await this.productsRepository.update(
          { id: product.id },
          { stock: product.stock + 1 },
        );
      }
    }

    return {
      message: `Order ${id} cancelled successfully`,
    };
  }
}
