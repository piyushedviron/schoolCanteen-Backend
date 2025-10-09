import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { ObjectType, Field, ID, Float } from '@nestjs/graphql';

@Schema()
@ObjectType()
export class MenuItem {
  @Prop({ required: true })
  @Field()
  name: string;

  @Prop()
  @Field({ nullable: true })
  description?: string;

  @Prop({ required: true })
  @Field(() => Float)
  price: number;

  @Prop()
  @Field({ nullable: true })
  imageUrl?: string;

  @Prop()
  @Field({ nullable: true })
  isVegetarian?: boolean;

  @Prop({ type: Types.ObjectId, ref: 'Category', required: true })
  categoryId: Types.ObjectId;

  @Field(() => ID)
  get categoryIdStr(): string {
    return this.categoryId.toString();
  }
}

export const MenuItemSchema = SchemaFactory.createForClass(MenuItem);

@Schema({ timestamps: true })
@ObjectType()
export class Menu extends Document {
  @Prop({ required: true })
  @Field(() => ID)
  canteenId: Types.ObjectId;

  @Prop({ required: true })
  @Field(() => ID)
  trusteeId: Types.ObjectId;

  @Prop({ type: [Types.ObjectId], required: true })
  @Field(() => [ID])
  schoolIds: Types.ObjectId[];

  @Prop({ type: [MenuItemSchema], default: [] })
  @Field(() => [MenuItem])
  items: Types.DocumentArray<MenuItem>;
}

export const MenuSchema = SchemaFactory.createForClass(Menu);
