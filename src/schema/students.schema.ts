import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID } from '@nestjs/graphql';
import * as bcrypt from 'bcrypt';

@Schema({ timestamps: true })
@ObjectType()
export class Student extends Document {
  @Field(() => ID)
  declare _id: string;

  @Prop({ type: String, required: true })
  @Field(() => ID)
  declare trusteeId: string;

  @Prop({ type: String, required: true })
  @Field(() => ID)
  declare schoolId: string;

  @Prop({ required: true })
  @Field()
  declare name: string;

  @Prop({ required: true, unique: true })
  @Field()
  declare email: string;

  @Prop({ required: true })
  declare password: string;

  @Prop({ default: 0 })
  @Field({ nullable: true })
  declare balance?: number;

  @Prop({ required: true })
  @Field()
  declare enrollment: string;

  @Prop()
  @Field({ nullable: true })
  declare phone_number?: string;
}

export const StudentSchema = SchemaFactory.createForClass(Student);

StudentSchema.pre<Student>('save', async function (next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});
