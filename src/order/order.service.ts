import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Context } from '@nestjs/graphql';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { OrderResponse } from 'src/dto/order/orderResponse.dto';
import { Order, ORDER_STATUS } from 'src/schema/orders.schema';
import { Types } from 'mongoose';
import { Student } from 'src/schema/students.schema';

@Injectable()
export class OrderService {
  constructor(
    @InjectModel(Order.name)
    private orderModel: Model<Order>,
  ) {}

  async createOrder(
    studentId: string,
    schoolId: string,
    body: any,
  ): Promise<Order> {
    try {
      const { canteen_id, net_amount, order_items } = body;
      const order = await this.orderModel.create({
        ...body,
        school_id: schoolId,
        student_id: studentId,
      });

      if (!order) {
        throw new BadRequestException('Failed to create order');
      }

      return order;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }
  async ordersForCanteen(
    canteenId: string,
    filters: any,
  ): Promise<OrderResponse> {
    try {
      const objId = new Types.ObjectId(canteenId);
      const {
        limit = 10,
        page = 1,
        searchField = '',
        searchValue = '',
        sort = 'createdAt',
        sortOrder = 'desc',
      } = filters;

      const skip = (page - 1) * limit;

      // 🔹 Step 1: Build the base match for the canteen
      const matchStage: any = {
        canteen_id: objId,
      };

      // 🔹 Step 2: Define aggregation pipeline
      const pipeline: any[] = [
        { $match: matchStage },
        {
          $lookup: {
            from: 'students',
            localField: 'student_id',
            foreignField: '_id',
            as: 'student',
          },
        },
        { $unwind: { path: '$student', preserveNullAndEmptyArrays: true } },
      ];

      // 🔹 Step 3: Add search filter (search by student fields)
      // if (search && search.trim() !== '') {
      // const regex = new RegExp(search, 'i');

      // pipeline.push({
      //   $match: {
      //     $or: [
      //       { 'student.name': regex },
      //       { 'student.enrollment': regex },
      //       { 'student.email': regex },
      //       { canteen_id: regex },
      //       { school_id: regex },
      //       { order_status: regex },
      //       { payment_status: regex },
      //       { 'order_items.name': regex },
      //       { net_amount: { $regex: search, $options: 'i' } },
      //       { discount: { $regex: search, $options: 'i' } },
      //     ],
      //   },
      // });
      // }

      if (searchValue && searchValue.trim() !== '') {
        if (searchField) {
          const regex = new RegExp(searchValue, 'i'); // Case-insensitive search
          pipeline.push({
            $match: {
              [searchField]: { $regex: regex },
            },
          });
        } else {
          const regex = new RegExp(searchValue, 'i');

          pipeline.push({
            $match: {
              $or: [
                { 'student.name': regex },
                { 'student.enrollment': regex },
                { 'student.email': regex },
                { canteen_id: regex },
                { school_id: regex },
                { order_status: regex },
                { payment_status: regex },
                { 'order_items.name': regex },
                { net_amount: { $regex: searchValue, $options: 'i' } },
                { discount: { $regex: searchValue, $options: 'i' } },
              ],
            },
          });
        }
      }

      // 🔹 Step 4: Count total results (for pagination)
      const countPipeline = [...pipeline, { $count: 'total' }];
      const totalResult = await this.orderModel.aggregate(countPipeline);
      const total = totalResult[0]?.total || 0;

      // 🔹 Step 5: Add sorting and pagination
      pipeline.push(
        { $sort: { [sort]: sortOrder === 'asc' ? 1 : -1 } },
        { $skip: skip },
        { $limit: limit },
      );

      // 🔹 Step 6: Execute final query
      const orders = await this.orderModel.aggregate(pipeline);

      return {
        message: 'Orders fetched successfully',
        data: orders,
        total,
        error: null,
      };
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  async getOrderDetails(id: string): Promise<Order> {
    try {
      const order = await this.orderModel.findById(id);
      if (!order) {
        throw new NotFoundException('Order not found');
      }
      return order;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  async updateOrderStatus(id: string, status: ORDER_STATUS): Promise<Order> {
    try {
      const order = await this.orderModel.findById(id);

      if (!order) {
        throw new NotFoundException('Order not found');
      }

      order.order_status = status;
      const statusUpdated = await order.save();

      return order;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  async ordersByStudent(studentId: string, filters: any): Promise<Order[]> {
    try {
      const {
        limit = 10,
        page = 1,
        sort = 'createdAt',
        sortOrder = -1,
        search = '',
      } = filters;
      const skip = (page - 1) * limit;
      const orders = await this.orderModel.aggregate([
        { $match: { student_id: studentId } },
        { $sort: { [sort]: sortOrder } },
        { $skip: skip },
        { $limit: limit },
      ]);

      if (!orders || orders.length === 0) {
        throw new NotFoundException('No orders found');
      }

      return orders;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }
}
