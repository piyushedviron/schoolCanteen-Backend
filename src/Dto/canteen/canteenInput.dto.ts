import { InputType,Field } from "@nestjs/graphql";
import { IsBoolean, IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

@InputType()
export class CanteenInput{
    
    @Field()
    @IsNotEmpty()
    @IsString()
    canteen_name:string;
    
    @Field()
    @IsNotEmpty()
    @IsString()
    @IsEmail()
    email:string;
    
    @Field()
    @IsNotEmpty()
    @IsString()
    @MinLength(8)
    @MaxLength(20)
    password:string;
    
    @Field({nullable:true})
    @IsBoolean()
    isActive:boolean;
    
    @Field({nullable:true})
    @IsBoolean()
    isOpen:boolean;
    
    @Field({nullable:true})
    @IsString()
    pg_key:string;
}