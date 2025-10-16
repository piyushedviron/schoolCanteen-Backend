import { Resolver, Query, Mutation, Args, Context } from '@nestjs/graphql';
import { Canteen } from '../schema/canteen.schema';
import { CanteenService } from './canteen.service';
import { CanteenLoginInput } from 'src/dto/canteen/canteenLoginInput.dto';
import { CanteenLoginResponse } from 'src/dto/canteen/loginResponse.dto';
import { UseGuards } from '@nestjs/common';
import { CanteenGuard } from './canteen.guard';

@Resolver(() => Canteen)
export class CanteenResolver {
  constructor(private readonly canteenService: CanteenService) {}

  @Mutation(() => CanteenLoginResponse)
  async loginCanteen(
    @Args('body') body: CanteenLoginInput,
  ): Promise<CanteenLoginResponse> {
    return this.canteenService.loginCanteen(body);
  }

  @Query(() => Canteen)
  // guard implementation
  async getCanteensBySchoolId(@Context() context) {
    const schoolId = context?.req?.student.school_id;
    return this.canteenService.getCanteensBySchoolId('1');
  }

  @UseGuards(CanteenGuard)
  @Query(() => Canteen)
  // guard implementation
  async getCanteenById(@Context() context) {
    const canteenId = context?.req?.canteen.id;
    const response = await this.canteenService.getCanteenById(canteenId);
    // console.log("🚀 ~ CanteenResolver ~ getCanteenById ~ response:", response)
    return response?.data;
  }
}
