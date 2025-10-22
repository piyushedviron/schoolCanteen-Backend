import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Request,
  UseGuards,
} from '@nestjs/common';
import { canteenResponse, CanteenService } from './canteen.service';
import { UpdateInput } from 'src/dto/canteen/updateInput.dto';
import { CanteenInput } from 'src/dto/canteen/canteenInput.dto';
import { CanteenJwtAuthGuard } from './canteen-jwt-auth.guard';
import { CurrentCanteen } from './current-canteen.decorator';

@Controller('canteen')
export class CanteenController {
  constructor(private readonly canteenService: CanteenService) {}

  @Post('register')
  async createCanteen(@Body() body: CanteenInput): Promise<canteenResponse> {
    return this.canteenService.createCanteen(body);
  }

  // @Post('login')
  // async loginCanteen(@Body() body: any): Promise<loginResponse> {

  //     return this.canteenService.loginCanteen(body)
  // }

  // @Get('canteens/school')
  // async getCanteensBySchoolId(@Request() req: any): Promise<canteenResponse> {
  //     return this.canteenService.getCanteensBySchoolId(req?.school?.id || "1");
  // }

  // @UseGuards(CanteenGuard)
  // @Get('getCanteen')
  // async getCanteenById(@Request() req: any): Promise<canteenResponse> {
  //     return this.canteenService.getCanteenById(req.canteen.id);
  // }

  @UseGuards(CanteenJwtAuthGuard)
  @Patch('updateInfo')
  async updateCanteenInfo(
    // @Request() req: any,
    @CurrentCanteen() canteen: any,
    @Body() body: UpdateInput,
  ): Promise<canteenResponse> {
    console.log(canteen._id);
    return this.canteenService.updateCanteenInfo(canteen._id, body);
  }

  @UseGuards(CanteenJwtAuthGuard)
  @Put('addSchools')
  async addSchools(
    // @Request() req: any,
    @CurrentCanteen() canteen: any,
    @Body() body: any,
  ): Promise<canteenResponse> {
    return this.canteenService.addSchools(canteen._id, body.school_ids);
  }

  @UseGuards(CanteenJwtAuthGuard)
  @Put('removeSchool')
  async removeSchools(
    // @Request() req: any,
    @CurrentCanteen() canteen: any,
    @Body() body: any,
  ): Promise<canteenResponse> {
    return this.canteenService.removeSchools(canteen._id, body.school_ids);
  }

  @UseGuards(CanteenJwtAuthGuard)
  @Delete('remove')
  async removeCanteen(@Request() req: any): Promise<boolean> {
    return this.canteenService.deleteCanteen(req.canteen.id);
  }
}
