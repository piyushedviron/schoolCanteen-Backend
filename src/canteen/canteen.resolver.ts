import { Resolver, Query, Mutation, Args, Context } from "@nestjs/graphql";
import { Canteen } from "src/schema/canteen.schema";
import { CanteenService } from "./canteen.service";
import { CanteenLoginInput } from "src/Dto/canteen/canteenLoginInput.dto";
import { LoginResponse } from "src/Dto/canteen/loginResponse.dto";


@Resolver(() => Canteen)
export class CanteenResolver {
    constructor(
        private readonly canteenService: CanteenService
    ) { }

    @Mutation(() => Canteen)
    async loginCanteen(
        @Args('body') body: CanteenLoginInput

    ): Promise<LoginResponse> {
        return this.canteenService.loginCanteen(body)
    }

    @Query(() => Canteen)
    // guard implementation
    async getCanteensBySchoolId(
        @Context() context,

    ) {
        const schoolId = context?.req?.student.school_id;
        return this.canteenService.getCanteensBySchoolId('1')
    }

    @Query(() => Canteen)
    // guard implementation
    async getCanteenById(
        @Context() context,

    ) {
        const canteenId = context?.req?.student.canteen_id;
        return this.canteenService.getCanteenById('');
    }
}