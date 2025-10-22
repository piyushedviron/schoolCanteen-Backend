import { InputType, Field, Int } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsOptional,
  IsNumber,
  IsPositive,
  IsString,
} from 'class-validator';
// mohit made all fields optional
@InputType()
export class Filters {
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @IsPositive()
  page: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @IsPositive()
  limit: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  search: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  searchField: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  searchValue: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  sort: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  sortOrder: string;
}
