import { ObjectType, Field, ID } from '@nestjs/graphql';
import { MenuCategoryType } from './menu-category-type';

@ObjectType()
export class MenuType {
  @Field(() => ID)
  id: string;

  @Field(() => ID)
  canteenId: string;

  @Field(() => ID)
  trusteeId: string;

  @Field(() => [ID])
  schoolIds: string[];

  @Field(() => [MenuCategoryType])
  items: MenuCategoryType[];
}
