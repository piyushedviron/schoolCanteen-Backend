import { InputType, Field } from '@nestjs/graphql';
import {
  IsBoolean,
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  MaxLength,
} from 'class-validator';
import { Trim } from 'class-sanitizer';
// mohit added trim here
@InputType()
export class CanteenInput {
  @Field()
  @Trim()
  @IsNotEmpty()
  @IsString()
  canteen_name: string;

  @Field()
  @Trim()
  @IsNotEmpty()
  @IsString()
  @IsEmail()
  email: string;

  @Field()
  @IsNotEmpty()
  @IsString()
  @MinLength(8)
  @MaxLength(20)
  password: string;

  @Field({ nullable: true })
  @IsBoolean()
  isActive: boolean;

  @Field({ nullable: true })
  @IsBoolean()
  isOpen: boolean;

  @Field({ nullable: true })
  @Trim()
  @IsString()
  pg_key: string;
}
