import { ObjectType, Field } from '@nestjs/graphql';
import { MenuItemType } from './menu-item-type';

@ObjectType()
export class MenuCategoryType {
  @Field()
  name: string;

  @Field(() => [MenuItemType])
  items: MenuItemType[];
}
