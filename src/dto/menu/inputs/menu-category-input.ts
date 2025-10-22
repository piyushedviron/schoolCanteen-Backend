import { InputType, Field } from '@nestjs/graphql';
import { IsArray, IsNotEmpty, IsString } from 'class-validator';
import { Trim } from 'class-sanitizer';
import { MenuItemInput } from './menu-item-input';

@InputType()
export class MenuCategoryInput {
  @Field()
  @Trim()
  @IsNotEmpty()
  @IsString()
  name: string;

  @Field(() => [MenuItemInput])
  @IsArray()
  @IsNotEmpty()
  items: MenuItemInput[];
}
