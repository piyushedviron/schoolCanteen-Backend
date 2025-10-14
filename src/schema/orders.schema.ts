import { Field, Float, ID, Int, ObjectType } from "@nestjs/graphql";
import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";


export enum ORDER_STATUS {
    PENIDNG = 'PENDING',
    SUCCESS = 'SUCCESS',
    REJECT = 'REJECT',
    PREPAIRED = 'PREPAIRED'
}

export enum PAYMENT_STATUS {
    PENDING = 'PENDING',
    SUCCESS = 'SUCCESS',
    REJECT = 'REJECT'
}

@ObjectType()
export class OrderItem {
    @Field()
    @Prop({
        type: String,
        required: true
    })
    name: string;

    @Field(() => Int)
    @Prop({
        type: Number,
        min: 1,
        required: true,
    })
    quantity: number;

    @Field(() => Float)
    @Prop({
        type: Number,
        min: 1,
        required: true
    })
    price: number;

}

@ObjectType()
@Schema({ timestamps: true })
export class Order extends Document {
    @Field(() => ID)
    @Prop({
        type: Types.ObjectId,
        ref: "Canteen",
        required: true
    })
    canteen_id: string;

    @Field(() => Float)
    @Prop({
        type: Number,
        required: true,
    })
    net_amount: number;

    @Field(()=>Float, { nullable: true })
    @Prop({
        type: Number,
        default: 0
    })
    discount: number;

    @Field({ nullable: true })
    @Prop({
        type: Date,
        default: Date.now(),
        // required: true
    })
    order_date: Date;

    @Field({ nullable: true })
    @Prop({
        type: String,
        enum: ORDER_STATUS,
        default: 'PENDING'
    })
    order_status: ORDER_STATUS;

    @Field({nullable:true})
    @Prop({
        type: String,
        enum: PAYMENT_STATUS,
        default: 'PENDING'
    })
    payment_status: PAYMENT_STATUS;

    @Field(() => ID)
    @Prop({
        type: Types.ObjectId,
        required: true,
    })
    school_id: Types.ObjectId;

    @Field(() => [OrderItem])
    @Prop({
        type: [OrderItem],
        required: true
    })
    order_items: [OrderItem];

    @Field(() => ID)
    @Prop({
        type: Types.ObjectId,
        required: true
    })
    student_id: Types.ObjectId;

    @Field(() => ID, { nullable: true })
    @Prop({
        type: Types.ObjectId,
        default: null
        // required: true
    })
    trustee_id: Types.ObjectId;

    // @Prop({
    //     type: Types.ObjectId,
    //     required: true
    // })
    // vendor_id: Types.ObjectId;

    @Field(() => ID, { nullable: true })
    @Prop({
        type: Types.ObjectId,
        default: null
    })
    collect_id: Types.ObjectId;

    @Field()
    createdAt?: Date;

    @Field()
    updatedAt?: Date;
}

export const OrderSchema = SchemaFactory.createForClass(Order);