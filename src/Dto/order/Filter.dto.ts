import { InputType,Field, Int } from "@nestjs/graphql";
import { IsNotEmpty, IsNumber, IsPositive, IsString } from "class-validator";

@InputType()
export class Filters{
    @Field(()=>Int,{nullable:true})
    
    @IsNumber()
    @IsPositive()
    page:number;

    @Field(()=>Int,{nullable:true})
    @IsNumber()
    @IsPositive()
    limit:number;

    @Field({nullable:true})
    @IsString()
    search:string;

    @Field({nullable:true})
    @IsString()
    sort:string;

    @Field({nullable:true})
    @IsString()
    sortOrder:string;


}