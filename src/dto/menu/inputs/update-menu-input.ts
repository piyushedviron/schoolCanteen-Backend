import { InputType, Field, ID, PartialType } from '@nestjs/graphql';
import { IsNotEmpty, IsString } from 'class-validator';
import { CreateMenuInput } from './create-menu-input';

@InputType()
export class UpdateMenuInput extends PartialType(CreateMenuInput) {
  @Field(() => ID)
  @IsNotEmpty()
  @IsString()
  id: string;
}
