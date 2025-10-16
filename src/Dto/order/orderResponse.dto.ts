import { ObjectType, Field } from '@nestjs/graphql';
import { Order } from 'src/schema/orders.schema';

@ObjectType()
export class OrderResponse {
  @Field()
  message: string;

  @Field(() => [Order], { nullable: true })
  data?: Order[] | null;

  @Field(() => String, { nullable: true })
  error: string | null;
}
