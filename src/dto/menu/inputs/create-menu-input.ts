import { InputType, Field, ID } from '@nestjs/graphql';
import { MenuItemInput } from './menu-item-input';

@InputType()
export class CreateMenuInput {
  @Field(() => ID)
  canteenId: string;

  @Field(() => ID)
  trusteeId: string;

  @Field(() => [ID])
  schoolIds: string[];

  @Field(() => [MenuItemInput], { defaultValue: [] })
  items: MenuItemInput[];
}
