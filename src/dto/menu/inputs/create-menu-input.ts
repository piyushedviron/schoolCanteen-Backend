import { InputType, Field, ID } from '@nestjs/graphql';
import { MenuCategoryInput } from './menu-category-input';

@InputType()
export class CreateMenuInput {
  @Field(() => ID)
  canteenId: string;

  @Field(() => ID)
  trusteeId: string;

  @Field(() => [ID])
  schoolIds: string[];

  @Field(() => [MenuCategoryInput])
  categories: MenuCategoryInput[];
}
