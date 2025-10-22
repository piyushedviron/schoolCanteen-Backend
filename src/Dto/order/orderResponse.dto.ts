import { ObjectType, Field } from '@nestjs/graphql';
import { OrderItem } from 'src/schema/orders.schema';
import { Student } from 'src/schema/students.schema';

@ObjectType()
export class OrderDTO {
  @Field(() => String)
  _id: string;

  @Field(() => String)
  canteen_id: string;

  @Field(() => String)
  student_id: string;

  @Field(() => String)
  trustee_id: string;

  @Field(() => String)
  collect_id: string;

  @Field(() => String)
  school_id: string;

  @Field()
  net_amount: number;

  @Field()
  discount: number;

  @Field()
  order_status: string;

  @Field()
  order_date: Date;

  @Field()
  payment_status: string;

  @Field(() => [OrderItem])
  order_items: OrderItem[];

  @Field()
  createdAt: string;

  @Field(() => Student, { nullable: true })
  student?: Student;
}

@ObjectType()
export class OrderResponse {
  @Field(() => String)
  message: string;

  @Field(() => Number)
  total: string;

  @Field(() => [OrderDTO], { nullable: true })
  data?: OrderDTO[] | null;

  @Field(() => String, { nullable: true })
  error: string | null;
}
