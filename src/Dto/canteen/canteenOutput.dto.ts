import { Field, InputType, ID } from '@nestjs/graphql';
import { Address, Bank_Details } from 'src/schema/canteen.schema';
import { Types } from 'mongoose';

@InputType()
export class CanteenOutput {
  @Field(() => ID, { nullable: true })
  trustee_id: Types.ObjectId;

  @Field(() => ID)
  _id: unknown;

  @Field(() => [ID], { nullable: true })
  school_ids: string[];

  @Field()
  canteen_name: string;

  @Field()
  email: string;

  @Field()
  password: string;

  @Field(() => Address)
  location: Address;

  @Field({ nullable: true })
  logo: string;

  @Field(() => Boolean, { nullable: true })
  isActive: boolean;

  @Field(() => Boolean, { nullable: true })
  isOpen: boolean;

  @Field({ nullable: true })
  pg_key: string;

  @Field()
  phone_number: string;

  //   @Field({ nullable: true })
  //   bank_details: Bank_Details;

  //   @Field(() => Cashfree_Cred)
  //   cashfree_cred: Cashfree_Cred;

  createdAt?: Date;

  updatedAt?: Date;
}
