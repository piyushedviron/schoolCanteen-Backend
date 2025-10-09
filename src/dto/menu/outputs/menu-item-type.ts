import { ObjectType, Field, ID, Float } from '@nestjs/graphql';

@ObjectType()
export class MenuItemType {
  @Field(() => ID)
  id: string;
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
