import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import * as bcrypt from "bcrypt";
import { Field, ID, ObjectType } from "@nestjs/graphql";


@ObjectType()
export class Address {

    _id: false;

    @Prop({
        type: String,
        required: true,
        trim: true,
        toLowerCase: true
    })
    city: string;

    @Prop({
        type: String,
        required: true,
        trim: true,
        toLowerCase: true
    })
    state: string;

    @Prop({
        type: String,
        required: true,
        trim: true,
        toLowerCase: true
    })
    country: string;

    @Prop({
        type: String,
        required: true,
    })
    pin: string;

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

    @Prop({
        type: String,
        default: null
    })
    client_id: string;

    @Prop({
        type: String,
        default: null
    })
    client_secret: string;

    @Prop({
        type: String,
        default: null
    })
    api_key: string;


}

@ObjectType()
export class Bank_Details {

    _id:false;

    @Field(() => String, { nullable: true })
    @Prop({
        type: String,
        default:null
    })
    account_holder_name: string;

    @Field(() => String, { nullable: true })
    @Prop({
        type: String,
        default:null
    })
    account_number: string;

    @Field(() => String, { nullable: true })
    @Prop({
        type:String,
        default:null
    })
    ifsc_code:string;

    @Field(()=>String)
    @Prop({
        type:String,
        default:null
    })
    beneficary_bank_and_address:string;

}

@ObjectType()
@Schema({ timestamps: true })
export class Canteen extends Document {
    @Field(() => ID)
    @Prop({
        type: Types.ObjectId,
    })
    trustee_id: Types.ObjectId;

    @Field(() => [ID])
    @Prop({
        type: Types.ObjectId,
        
    })
    school_ids: [Types.ObjectId];

    @Field(() => String)
    @Prop({
        type: String,
        required: true,
        toLowerCase: true,
        trim: true
    })
    canteen_name: string;

    @Field(() => String)
    @Prop({
        type: String,
        required: true,
        unique: true,
        trim: true,
        toLowerCase: true
    })
    email: string;

    @Field(() => String)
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
    @Field(()=>Bank_Details,{nullable:true})
    @Prop({
        type:Bank_Details,
        default:null
    })
    bank_details:Bank_Details;

    @Field(() => String, { nullable: true })
    @Prop({
        type: String,
        default:null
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

    @Field(() => String)
    @Prop({
        type: String,
        default:null
    })
    pg_key: string;

    @Field(()=>String)
    @Prop({
        type:String,
        required:true,
        // minLength:10,
        // maxLength:10
    })
    phone_number:string;
    
    @Field(()=>Cashfree_Cred)
    @Prop({
        type: Cashfree_Cred,
        default:null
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

CanteenSchema.methods.verifyPassword = async function(password:string):Promise<boolean>{
    try {
        const isPasswordCorrect = await bcrypt.compare(password,this.password);

        return isPasswordCorrect;
    } catch (error) {
        return false;
    }
}