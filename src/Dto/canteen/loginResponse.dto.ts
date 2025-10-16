import { ObjectType, Field } from '@nestjs/graphql';
import { Canteen } from 'src/schema/canteen.schema';

@ObjectType()
export class CanteenLoginResponse {
  @Field(() => Canteen, { nullable: true })
  data: Canteen;

  @Field()
  token: string;
}
