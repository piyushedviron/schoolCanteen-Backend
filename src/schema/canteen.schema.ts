import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import * as bcrypt from "bcrypt";
import { Field, ID, ObjectType } from "@nestjs/graphql";


@ObjectType()
export class Address {

    _id: false;

    @Field()
    @Prop({
        type: String,
        required: true,
        trim: true,
        toLowerCase: true
    })
    city: string;

    @Field()
    @Prop({
        type: String,
        required: true,
        trim: true,
        toLowerCase: true
    })
    state: string;

    @Field()
    @Prop({
        type: String,
        required: true,
        trim: true,
        toLowerCase: true
    })
    country: string;

    @Field()
    @Prop({
        type: String,
        required: true,
    })
    pin: string;

    @Field()
    @Prop({
        type: String,
        required: true,
        trim: true,
        toLowerCase: true
    })
    address: string;

}

@ObjectType()
export class Cashfree_Cred {

    _id: false;

    @Field({ nullable: true })
    @Prop({
        type: String,
        default: ""
    })
    client_id: string;

    @Field({ nullable: true })
    @Prop({
        type: String,
        default: ""
    })
    client_secret: string;

    @Field({ nullable: true })
    @Prop({
        type: String,
        default: ""
    })
    api_key: string;

}

@ObjectType()
export class Bank_Details {

    _id: false;

    @Field({ nullable: true })
    @Prop({
        type: String,
        default: ""
    })
    account_holder_name: string;

    @Field({ nullable: true })
    @Prop({
        type: String,
        default: ""
    })
    account_number: string;

    @Field({ nullable: true })
    @Prop({
        type: String,
        default: ""
    })
    ifsc_code: string;

    @Field({ nullable: true })
    @Prop({
        type: String,
        default: ""
    })
    beneficary_bank_and_address: string;

}

@ObjectType()
@Schema({ timestamps: true })
export class Canteen extends Document {
    @Field(() => ID, { nullable: true })
    @Prop({
        type: Types.ObjectId,
    })
    trustee_id: Types.ObjectId;

    @Field(() => [ID], { nullable: true })
    @Prop({
        type: [String],
        default: []

    })
    school_ids: string[];

    @Field()
    @Prop({
        type: String,
        required: true,
        toLowerCase: true,
        trim: true
    })
    canteen_name: string;

    @Field()
    @Prop({
        type: String,
        required: true,
        unique: true,
        trim: true,
        toLowerCase: true
    })
    email: string;

    @Field()
    @Prop({
        type: String,
        required: true,
        min: 8,
        max: 20,
    })
    password: string;

    @Field(() => Address)
    @Prop({
        type: Address,
        required: true,
    })
    location: Address;

    // add bank 
    @Field(() => Bank_Details, { nullable: true })
    @Prop({
        type: Bank_Details,
        default: null
    })
    bank_details: Bank_Details;

    @Field({ nullable: true })
    @Prop({
        type: String,
        default: ""
    })
    logo: string;

    @Field(() => Boolean, { nullable: true })
    @Prop({
        type: Boolean,
        default: true,
    })
    isActive: boolean;

    @Field(() => Boolean, { nullable: true })
    @Prop({
        type: Boolean,
        default: true,
    })
    isOpen: boolean;

    @Field({ nullable: true })
    @Prop({
        type: String,
        default: ""
    })
    pg_key: string;

    @Field()
    @Prop({
        type: String,
        required: true,
        // minLength:10,
        // maxLength:10
    })
    phone_number: string;

    @Field(() => Cashfree_Cred)
    @Prop({
        type: Cashfree_Cred,
        default: null
    })
    cashfree_cred: Cashfree_Cred;

    createdAt?: Date;

    updatedAt?: Date;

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

CanteenSchema.methods.verifyPassword = async function (password: string): Promise<boolean> {
    try {
        const isPasswordCorrect = await bcrypt.compare(password, this.password);

        return isPasswordCorrect;
    } catch (error) {
        return false;
    }
}