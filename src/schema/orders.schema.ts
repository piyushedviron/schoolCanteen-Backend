import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";

@Schema({ timestamps: true })
export class Order extends Document {
    @Prop({
        type: Types.ObjectId,
        ref: "Canteen",
        required: true
    })
    canteen_id: Types.ObjectId;

    @Prop({
        type: Number,
        required: true,
    })
    net_amount: number;

    @Prop({
        type: Number
    })
    discount: number;

    @Prop({
        type: Date,
        required: true
    })
    order_date: Date;

    @Prop({
        type: Types.ObjectId,
    })
    school_id: Types.ObjectId;

    @Prop({
        type:Object,
        required:true
    })
    order_items: [Object];

    @Prop({
        type: Types.ObjectId,
        required: true
    })
    student_id: Types.ObjectId;

    @Prop({
        type: Types.ObjectId,
        required: true
    })
    trustee_id: Types.ObjectId;

    // @Prop({
    //     type: Types.ObjectId,
    //     required: true
    // })
    // vendor_id: Types.ObjectId;

    @Prop({
        type: Types.ObjectId,
        
    })
    collect_id: Types.ObjectId;

    createdAt?: Date;

    updatedAt?: Date;
}

export const OrderSchema = SchemaFactory.createForClass(Order);