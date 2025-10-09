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
        ref: "School"
    })
    school_ids: [Types.ObjectId];

    @Prop({
        type:Object,
        required:true
    })
    order_items: [Object];

    @Prop({
        type: Types.ObjectId,
        ref: "Student",
        required: true
    })
    student_id: Types.ObjectId;

    @Prop({
        type: Types.ObjectId,
        ref: "Trustee",
        required: true
    })
    trustee_id: Types.ObjectId;

    @Prop({
        type: Types.ObjectId,
        ref: "Vendor",
        required: true
    })
    vendor_id: Types.ObjectId;

    @Prop({
        type: Types.ObjectId,
        ref: "Collect",
        required: true
    })
    collect_id: Types.ObjectId;
}

export const OrderSchema = SchemaFactory.createForClass(Order);