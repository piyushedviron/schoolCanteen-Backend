/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Resolver, Query, Mutation, Args, Context } from '@nestjs/graphql';
import { Canteen } from '../schema/canteen.schema';
import { CanteenService } from './canteen.service';
import { CanteenLoginInput } from 'src/dto/canteen/canteenLoginInput.dto';
import { CanteenGuard } from './canteen.guard';
// mohit added these imports
import { CanteenLoginResponse } from '../dto/canteen/loginResponse.dto';
import { CurrentStudent } from 'src/student/current-student.decorator';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/student/jwt-auth-guard';
import { CanteenJwtAuthGuard } from './canteen-jwt-auth.guard';
import { Order } from 'src/schema/orders.schema';
import { OrderService } from 'src/order/order.service';
import { ORDER_STATUS } from 'src/schema/orders.schema';
import { CurrentCanteen } from './current-canteen.decorator';
import { Filters } from 'src/dto/order/Filter.dto';
import { CanteenOutput } from 'src/dto/canteen/canteenOutput.dto';

@Resolver(() => Canteen)
export class CanteenResolver {
  constructor(
    private readonly canteenService: CanteenService,
    private readonly orderService: OrderService,
  ) {}

  // @UseGuards(CanteenJwtAuthGuard)
  @Query(() => Order, { name: 'orderDetails' })
  //how to get the id for this request
  async getOrderDetails(@Args('id') id: string): Promise<Order> {
    return this.orderService.getOrderDetails(id);
  }

  @UseGuards(CanteenJwtAuthGuard)
  @Mutation(() => Order)
  async updateOrderStatus(
    // @Context() context,
    @Args('id') id: string,
    @Args('status') status: ORDER_STATUS,
  ): Promise<Order> {
    return this.orderService.updateOrderStatus(id, status);
  }

  // @UseGuards(CanteenJwtAuthGuard)
  // @Query(() => [Order], { name: 'orderForCanteen' })
  // // guard implementation
  // async ordersForCanteen(
  //   // @Context() context,
  //   @CurrentCanteen() canteen: any,
  //   @Args('filters', { type: () => Filters }) filters: Filters,
  // ): Promise<Order[]> {
  //   console.log('canteen resolver: ', canteen);
  //   return this.orderService.ordersForCanteen(canteen._id, filters);
  // }

  @Mutation(() => CanteenLoginResponse)
  async loginCanteen(
    @Args('body') body: CanteenLoginInput,
  ): Promise<CanteenLoginResponse> {
    return this.canteenService.loginCanteen(body);
    // mohit added
    // console.log(await this.canteenService.loginCanteen(body));
    // return await this.canteenService.loginCanteen(body);
  }

  @UseGuards(JwtAuthGuard)
  @Query(() => [Canteen], { name: 'CanteensBySchoolId' })
  async getCanteensBySchoolId(
    @CurrentStudent() student: any,
  ): Promise<Canteen[] | null> {
    // const schoolId = context?.req?.student.school_id;
    console.log('student', student);
    return this.canteenService.getCanteensBySchoolId(student.schoolId);
  }

  // @UseGuards(CanteenGuard)
  @UseGuards(CanteenJwtAuthGuard)
  @Query(() => Canteen)
  // guard implementation
  async getCanteenByIdForCanteens(@Context() context) {
    const canteenId = context?.req?.user?.id;
    const response = await this.canteenService.getCanteenById(canteenId);
    console.log('🚀 ~ CanteenResolver ~ getCanteenById ~ response:', response);
    return response;
  }
  @UseGuards(CanteenJwtAuthGuard)
  @Query(() => Canteen)
  // guard implementation
  // To be asked by raj where the id will come from
  async getCanteenById(@CurrentStudent() canteen: any): Promise<CanteenOutput> {
    // const canteenId = context?.req?.student.canteen_id;

    console.log('canteen', canteen._id);
    return this.canteenService.getCanteenById(canteen._id);
  }
}
