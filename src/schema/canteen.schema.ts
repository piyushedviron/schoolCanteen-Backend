import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import * as bcrypt from "bcrypt";

@Schema({ timestamps: true })
export class Canteen extends Document {
    @Prop({
        type: Types.ObjectId,
        ref: "Trustee",
        required: true
    })
    trustee_id: Types.ObjectId;

    @Prop({
        type: Types.ObjectId,
        ref: "School",
        required: true
    })
    school_ids: [Types.ObjectId];

    @Prop({
        type: String,
        required: true,
        toLowerCase: true,
        trim: true
    })
    canteen_name: string;

    @Prop({
        type: String,
        required: true,
        unique: true,
        trim: true,
        toLowerCase: true
    })
    email: string;

    @Prop({
        type: String,
        required: true,
        min: 8,
        max: 20,
    })
    password: string;

    @Prop({
        type: String,
        required: true,
        trim: true,
        toLowerCase: true,
    })
    location: string;

    @Prop({
        type: String,
    })
    logo: string;
}

export const CanteenSchema = SchemaFactory.createForClass(Canteen);

CanteenSchema.pre('save', async function (next) {
    const canteen: any = this;
    if (!canteen.isModified('password')) {
        return next();
    }

    try {
        const saltRounds = 10;
        const hash = await bcrypt.hash(canteen.password, saltRounds);

        canteen.password = hash;

        next();

    } catch (error) {
        return next(error);
    }
})

