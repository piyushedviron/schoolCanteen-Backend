import { InputType, Field, ID } from '@nestjs/graphql';
import { IsArray, IsNotEmpty, IsString } from 'class-validator';
import { MenuCategoryInput } from './menu-category-input';

@InputType()
export class CreateMenuInput {
  @Field(() => ID)
  @IsNotEmpty()
  @IsString()
  trusteeId: string;

  @Field(() => [ID])
  @IsArray()
  @IsNotEmpty()
  schoolIds: string[];

  @Field(() => [MenuCategoryInput])
  @IsArray()
  @IsNotEmpty()
  categories: MenuCategoryInput[];
}
