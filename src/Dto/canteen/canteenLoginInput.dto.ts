import { Field,InputType } from "@nestjs/graphql";
import { IsEmail, IsNotEmpty, IsString } from "class-validator";

@InputType()
export class CanteenLoginInput{
    @Field()
    @IsNotEmpty()
    @IsString()
    @IsEmail()
    email:string;

    @Field()
    @IsNotEmpty()
    @IsString()
    password:string;
}

