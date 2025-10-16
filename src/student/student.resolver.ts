/* eslint-disable no-useless-catch */
import {
  Resolver,
  Mutation,
  Query,
  Args,
  ObjectType,
  Field,
} from '@nestjs/graphql';
import { StudentService } from './student.service';
import { LoginStudentInput } from '../dto/student/login-student-dto';
import { Student } from '../schema/students.schema';
import { OrderService } from 'src/order/order.service';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/student/jwt-auth-guard';
import { CurrentStudent } from './current-student.decorator';
import { Filters } from 'src/dto/order/Filter.dto';
import { Order } from 'src/schema/orders.schema';
import { OrderInput } from 'src/dto/order/orderInput.dto';

@ObjectType()
class LoginResponse {
  @Field()
  access_token: string;

  @Field(() => Student)
  student: Student;
}

@Resolver(() => Student)
export class StudentResolver {
  constructor(
    private readonly studentService: StudentService,
    private readonly orderService: OrderService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Query(() => [Order], { name: 'ordersByStudent' })
  async ordersByStudent(
    // @Context() context,
    @CurrentStudent() Student: any,
    @Args('filters', { type: () => Filters }) filters: Filters,
  ): Promise<Order[]> {
    const studentId = Student?._id;
    console.log(studentId);
    return this.orderService.ordersByStudent(studentId, filters);
  }

  @UseGuards(JwtAuthGuard)
  @Mutation(() => Order)
  async createOrder(
    @Args('body') body: OrderInput,
    @CurrentStudent() student,
  ): Promise<Order> {
    const studentId = student._id;
    const schoolId = student.schoolId;

    return this.orderService.createOrder(studentId, schoolId, body);
  }

  @Mutation(() => LoginResponse)
  async studentLogin(@Args('loginData') loginData: LoginStudentInput) {
    try {
      console.log(loginData);
      return await this.studentService.login(
        loginData.email,
        loginData.password,
      );
    } catch (error) {
      throw error;
    }
  }
}
