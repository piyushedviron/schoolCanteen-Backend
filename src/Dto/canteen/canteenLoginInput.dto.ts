import { Field,InputType } from "@nestjs/graphql";
import { IsEmail, IsNotEmpty, IsString } from "class-validator";
import { Trim } from "class-sanitizer";

@InputType()
export class CanteenLoginInput{
    @Field()
    @Trim()
    @IsNotEmpty()
    @IsString()
    @IsEmail()
    email:string;

    @Field()
    @IsNotEmpty()
    @IsString()
    password:string;
}

