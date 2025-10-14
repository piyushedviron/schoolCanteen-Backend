import { InputType, Field } from '@nestjs/graphql';
import { MenuItemInput } from './menu-item-input';

@InputType()
export class MenuCategoryInput {
  @Field()
  name: string;

  @Field(() => [MenuItemInput])
  items: MenuItemInput[];
}
