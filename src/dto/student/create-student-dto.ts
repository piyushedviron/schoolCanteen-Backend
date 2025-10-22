import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { Trim } from 'class-sanitizer';
import { Field, ID } from '@nestjs/graphql';

export class CreateStudentDto {
  @Field(() => ID)
  @IsNotEmpty()
  @IsString()
  trusteeId: string;

  @Field(() => ID)
  @IsNotEmpty()
  @IsString()
  schoolId: string;

  @Trim()
  @IsNotEmpty()
  @IsString()
  @Field()
  name: string;

  @Trim()
  @IsEmail()
  @Field()
  email: string;

  @MinLength(6)
  @Field()
  password: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  phone_number?: string;

  @Trim()
  @IsNotEmpty()
  @Field()
  enrollment: string;
}
