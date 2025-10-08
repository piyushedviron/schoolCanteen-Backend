import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Menu extends Document {
  @Prop({ type: Types.ObjectId, ref: 'Canteen', required: true })
  canteenId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Trustee', required: true })
  trusteeId: Types.ObjectId;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'School' }], required: true })
  schoolIds: Types.ObjectId[];

  @Prop({ required: true })
  name: string;

  @Prop()
  description?: string;

  @Prop({ required: true })
  price: number;

  @Prop()
  imageUrl?: string;

  @Prop()
  isVegetarian?: boolean;

  @Prop({ type: Types.ObjectId, ref: 'Category', required: true })
  categoryId: Types.ObjectId;
}

export const MenuSchema = SchemaFactory.createForClass(Menu);
