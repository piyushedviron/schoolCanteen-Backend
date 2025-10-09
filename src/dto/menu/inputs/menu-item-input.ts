import { InputType, Field, ID, Float } from '@nestjs/graphql';

@InputType()
export class MenuItemInput {
  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => Float)
  price: number;

  @Field({ nullable: true })
  imageUrl?: string;

  @Field({ nullable: true })
  isVegetarian?: boolean;

  @Field(() => ID)
  categoryId: string;
}
