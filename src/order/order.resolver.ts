import { Resolver, Query, Mutation, Args, Context } from "@nestjs/graphql";
import { OrderService } from "./order.service";
import { Order, ORDER_STATUS } from "src/schema/orders.schema";
import { OrderInput } from "src/Dto/order/orderInput.dto";
import { OrderResponse } from "src/Dto/order/orderResponse.dto";
import { Filters } from "src/Dto/order/Filter.dto";


@Resolver(() => Order)
export class OrderResolver {
    constructor(
        private readonly orderService: OrderService
    ) { }

    @Query(() => Order, { name: 'orderDetails' })
    async getOrderDetails(
        @Args('id') id: string
    ): Promise<Order> {
        return this.orderService.getOrderDetails(id);
    }

    @Query(() => [Order], { name: 'ordersByStudent' })
    async ordersByStudent(
        @Context() context,
        @Args('filters',{type:()=>Filters}) filters: Filters
    ): Promise<Order[]> {
        const studentId = context?.req?.student?.id;
        return this.orderService.ordersByStudent("1", filters)
    }

    // @Mutation(() => Order)
    // async createOrder(p
    //     @Context() context,
    //     @Args('body') body: OrderInput,
    // ):Promise<Order> {

    //     const studentId = context?.req?.student?.id || "123"
    //     const schoolId = context?.req?.school?.id||"1"

    //     return this.orderService.createOrder(studentId, schoolId, body)
    // }
    // canteen resolver 

    @Mutation(() => Order)
    async updateOrderStatus(
        // @Context() context,
        @Args('id') id: string,
        @Args('status',) status: ORDER_STATUS
    ): Promise<Order> {
        return this.orderService.updateOrderStatus(id, status)
    }

    @Query(() => Order, { name: 'orderForCanteen' })
    // guard implementation
    async ordersForCanteen(
        @Context() context,
        @Args('filters', { type: () => Filters }) filters: Filters
    ) {
        const canteenId = context.req.canteen._id
        return this.orderService.ordersForCanteen("", filters)
    }

}