/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Resolver, Query, Mutation, Args, Context } from '@nestjs/graphql';
import { OrderService } from './order.service';
import { Order, ORDER_STATUS } from 'src/schema/orders.schema';
import { OrderInput } from 'src/dto/order/orderInput.dto';
import { OrderResponse } from 'src/dto/order/orderResponse.dto';
import { Filters } from 'src/dto/order/Filter.dto';
import { CurrentCanteen } from 'src/canteen/current-canteen.decorator';
import { CurrentStudent } from 'src/student/current-student.decorator';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/student/jwt-auth-guard';
import { CanteenJwtAuthGuard } from 'src/canteen/canteen-jwt-auth.guard';

@Resolver(() => Order)
export class OrderResolver {
  constructor(private readonly orderService: OrderService) {}

  // canteen resolver
}
