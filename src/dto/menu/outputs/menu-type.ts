import { ObjectType, Field, ID } from '@nestjs/graphql';
import { MenuItemType } from './menu-item-type';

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

  @Field(() => [MenuItemType])
  items: MenuItemType[];
}
