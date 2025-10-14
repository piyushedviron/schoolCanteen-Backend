import { ObjectType, Field } from "@nestjs/graphql";
import { Canteen } from "src/schema/canteen.schema";


@ObjectType()
export class LoginResponse {
    @Field()
    data: any;

    @Field()
    token: string;
}