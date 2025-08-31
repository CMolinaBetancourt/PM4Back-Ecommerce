import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDTO } from './dto/createOrder.dto';
import { AuthGuard } from '../auth/auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from 'src/decorators/roles.decorator';
import { Role } from '../auth/roles.enum';
import { Orders } from './entity/order.entity';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @ApiOperation({ summary: 'Retrieves a list of all orders' })
  @ApiBearerAuth()
  @Get()
  @Roles(Role.ADMIN)
  @UseGuards(AuthGuard, RolesGuard)
  getOrders() {
    return this.ordersService.getOrdersService();
  }

  @ApiOperation({ summary: 'Creates a new order' })
  @ApiBearerAuth()
  @Post()
  @UseGuards(AuthGuard)
  createOrder(@Body() createOrderDTO: CreateOrderDTO) {
    return this.ordersService.createOrderService(createOrderDTO);
  }

  @ApiOperation({ summary: 'Retrieves a specific order by ID' })
  @ApiBearerAuth()
  @Get(':id')
  @UseGuards(AuthGuard)
  getOrderById(@Param('id', ParseUUIDPipe) id: string) {
    return this.ordersService.getOrderByIdService(id);
  }

  @ApiOperation({
    summary: 'Cancels an existing order by ID and restores inventory',
  })
  @ApiBearerAuth()
  @Put(':id/cancel')
  @Roles(Role.ADMIN)
  @UseGuards(AuthGuard, RolesGuard)
  cancelOrder(@Param('id', ParseUUIDPipe) id: string) {
    return this.ordersService.cancelOrderService(id);
  }
}
