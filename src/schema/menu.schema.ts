import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import {
  ObjectType,
  Field,
  ID,
  Float,
  Int,
} from '@nestjs/graphql';

@Schema()
@ObjectType()
export class Item {
  @Field(() => ID, { name: 'id' })
  _id?: Types.ObjectId;

  @Field()
  @Prop({ required: true })
  name: string;

  @Field(() => Float)
  @Prop({ required: true })
  price: number;

  @Field(() => Boolean)
  @Prop({ required: true, default: true })
  isAvailable: boolean;

  @Field(() => Int, { nullable: true })
  @Prop({ required: false })
  quantity?: number;

  @Field({ nullable: true })
  @Prop()
  description?: string;

  @Field({ nullable: true })
  @Prop()
  imageUrl?: string;

  @Field({ nullable: true })
  @Prop()
  isVegetarian?: boolean;
}

export const ItemSchema = SchemaFactory.createForClass(Item);

@Schema()
@ObjectType()
export class MenuCategory {
  @Prop({ required: true })
  @Field()
  name: string;

  @Prop({ type: [ItemSchema], default: [] })
  @Field(() => [Item])
  items: Item[];
}

export const MenuCategorySchema = SchemaFactory.createForClass(MenuCategory);

@Schema({ timestamps: true })
@ObjectType()
export class Menu extends Document {
  @Field(() => ID)
  declare id: string;

  @Prop({ required: true })
  @Field(() => ID)
  canteenId: Types.ObjectId;

  @Prop({ required: true })
  @Field(() => ID)
  trusteeId: Types.ObjectId;

  @Prop({ type: [Types.ObjectId], required: true })
  @Field(() => [ID])
  schoolIds: Types.ObjectId[];

  @Prop({ type: [MenuCategorySchema], default: [] })
  @Field(() => [MenuCategory])
  categories: MenuCategory[];
}

export const MenuSchema = SchemaFactory.createForClass(Menu);

// Pagination types
@ObjectType()
export class PaginationInfo {
  @Field(() => Int)
  currentPage: number;

  @Field(() => Int)
  pageSize: number;

  @Field(() => Int)
  totalPages: number;

  @Field(() => Int)
  totalItems: number;

  @Field(() => Boolean)
  hasNextPage: boolean;

  @Field(() => Boolean)
  hasPreviousPage: boolean;
}

@ObjectType()
export class PaginatedMenuResponse {
  @Field(() => [Menu])
  menus: Menu[];

  @Field(() => PaginationInfo)
  pagination: PaginationInfo;
}
