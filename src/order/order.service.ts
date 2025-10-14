import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Context } from '@nestjs/graphql';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { OrderResponse } from 'src/Dto/order/orderResponse.dto';
import { Order, ORDER_STATUS } from 'src/schema/orders.schema';



@Injectable()
export class OrderService {
    constructor(
        @InjectModel(Order.name)
        private orderModel: Model<Order>
    ) { }

    async createOrder(
        studentId: string,
        schoolId: string,
        body: any
    ): Promise<Order> {
        try {
            const { canteen_id, net_amount, order_items } = body
            const order = await this.orderModel.create({
                canteen_id,
                net_amount,
                order_items,
                school_id: schoolId,
                student_id: studentId

            })

            if (!order) {
                throw new BadRequestException('Failed to create order')
            }

            return order
        } catch (error) {
            throw new BadRequestException(error.message)
        }
    }

    async ordersForCanteen(canteenId: string, filters: any): Promise<OrderResponse> {
        try {
            const { limit = 10, page = 1, search = "", sort = "createdAt", sortOrder = "asc" } = filters;
            //search by studentName,studentId, transactionId:collectId
            const skip = (page - 1) * limit;
            const orders = await this.orderModel.aggregate([
                { $match: { canteen_id: canteenId } },
                { $skip: skip },
                { $limit: limit }
            ])

            if (!orders || orders.length === 0) {
                return {
                    message: 'No data found',
                    data: null,
                    error: null
                }
            }


            return {
                message: 'Orders fetched successfully',
                data: orders,
                error: null
            }


        } catch (error) {
            throw new BadRequestException(error.message)
        }
    }

    async getOrderDetails(id: string): Promise<Order> {
        try {
            const order = await this.orderModel.findById(id);
            if (!order) {
                throw new NotFoundException('Order not found')
            }
            return order
        } catch (error) {
            throw new BadRequestException(error.message)
        }
    }

    async updateOrderStatus(id: string, status: ORDER_STATUS): Promise<Order> {
        try {
            const order = await this.orderModel.findById(id);

            if (!order) {
                throw new NotFoundException('Order not found')
            }

            order.order_status = status;
            const statusUpdated = await order.save();

            return order
        } catch (error) {
            throw new BadRequestException(error.message)
        }
    }

    async ordersByStudent(
        studentId: string,
        filters: any
    ):Promise<Order[]> {
        try {
            const { limit=10, page=1, sort="createdAt", sortOrder=-1, search="" } = filters
            const skip = (page-1)*limit;
            const orders = await this.orderModel.aggregate([
                { $match: { student_id: studentId } },
                {$sort:{[sort]:sortOrder}},
                {$skip:skip},
                {$limit:limit}
            ])
    
            if(!orders || orders.length === 0){
                throw new NotFoundException('No orders found')
            }
    
            return orders;
        } catch (error) {
            throw new BadRequestException(error.message)
        }
    }
}
