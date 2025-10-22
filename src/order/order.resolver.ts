/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Resolver, Query, Mutation, Args, Context } from '@nestjs/graphql';
import { OrderService } from './order.service';
import { Order, ORDER_STATUS } from 'src/schema/orders.schema';
import { OrderInput } from 'src/dto/order/orderInput.dto';
import { OrderResponse } from 'src/dto/order/orderResponse.dto';
import { Filters } from 'src/dto/order/Filter.dto';
import { CanteenGuard } from 'src/canteen/canteen.guard';
import { CurrentCanteen } from 'src/canteen/current-canteen.decorator';
import { CurrentStudent } from 'src/student/current-student.decorator';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/student/jwt-auth-guard';
import { CanteenJwtAuthGuard } from 'src/canteen/canteen-jwt-auth.guard';

@Resolver(() => Order)
export class OrderResolver {
  constructor(private readonly orderService: OrderService) {}

  // canteen resolver

  @Mutation(() => Order)
  async updateOrderStatus(
    // @Context() context,
    @Args('id') id: string,
    @Args('status') status: ORDER_STATUS,
  ): Promise<Order> {
    console.log("🚀 ~ OrderResolver ~ updateOrderStatus ~ id, status:", id, status)
    return this.orderService.updateOrderStatus(id, status);
  }

  // @UseGuards(CanteenGuard)
  @UseGuards(CanteenJwtAuthGuard)
  @Query(() => OrderResponse, { name: 'orderForCanteen' })
  // guard implementation
  async ordersForCanteen(
    @Context() context,
    @Args('filters', { type: () => Filters }) filters: Filters,
  ) {
    const canteenId = context.req.user.id;
    const response = await this.orderService.ordersForCanteen(
      canteenId,
      filters,
    );
    console.log('🚀 ~ OrderResolver ~ ordersForCanteen ~ response:', response);
    return response;
  }
}
