import { InputType, Field, Float, Int } from '@nestjs/graphql';
import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';
import { Trim } from 'class-sanitizer';

@InputType()
export class MenuItemInput {
  @Field()
  @Trim()
  @IsNotEmpty()
  @IsString()
  name: string;

  @Field(() => Float)
  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  price: number;

  @Field(() => Boolean, { defaultValue: true })
  @IsBoolean()
  isAvailable: boolean;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @IsPositive()
  quantity?: number;

  @Field({ nullable: true })
  @IsOptional()
  @Trim()
  @IsString()
  description?: string;

  @Field({ nullable: true })
  @IsOptional()
  @Trim()
  @IsString()
  imageUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsBoolean()
  isVegetarian?: boolean;
}
