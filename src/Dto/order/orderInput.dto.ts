import { Field, Float, ID, InputType } from "@nestjs/graphql";
import { IsNegative, IsNotEmpty, IsNumber, IsPositive, IsString } from "class-validator";

@InputType()
export class OrderItemInput {
    @Field()
    @IsNotEmpty()
    @IsString()
    name: string;

    @Field()
    @IsNotEmpty()
    @IsNumber()
    @IsPositive()
    quantity: number;

    @Field()
    @IsNotEmpty()
    @IsNumber()
    @IsPositive()
    price: number;
}

@InputType()
export class OrderInput {
    @Field(()=>ID)
    @IsNotEmpty()
    @IsString()
    canteen_id:string;

    @Field(()=>Float)
    @IsNotEmpty()
    @IsNumber()
    @IsPositive()
    net_amount:number;

    @Field(()=>Float,{nullable:true})
    @IsNumber()
    @IsPositive()
    discount:number;

    @Field(()=>[OrderItemInput])
    @IsNotEmpty()
    order_items: OrderItemInput[];

    @Field(()=>ID)
    @IsNotEmpty()
    @IsString()
    school_id:string;
    
    @Field(()=>ID)
    @IsNotEmpty()
    @IsString()
    student_id:string;
}
