import { InputType, Field, Float, Int } from '@nestjs/graphql';

@InputType()
export class MenuItemInput {
  @Field()
  name: string;

  @Field(() => Float)
  price: number;

  @Field(() => Boolean, { defaultValue: true })
  isAvailable: boolean;

  @Field(() => Int, { nullable: true })
  quantity?: number;

  @Field({ nullable: true })
  description?: string;

  @Field({ nullable: true })
  imageUrl?: string;

  @Field({ nullable: true })
  isVegetarian?: boolean;
}
