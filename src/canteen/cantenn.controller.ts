import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Request, UseGuards } from "@nestjs/common";
import { canteenResponse, CanteenService } from "./canteen.service";
import { UpdateInput } from "src/Dto/canteen/updateInput.dto";
import { CanteenInput } from "src/Dto/canteen/canteenInput.dto";
import { CanteenGuard } from "./canteen.guard";

@Controller('canteen')
export class CanteenController {
    constructor(private readonly canteenService: CanteenService) { }

    @Post('register')
    async createCanteen(@Body() body: CanteenInput): Promise<canteenResponse> {

        return this.canteenService.createCanteen(body)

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

    @UseGuards(CanteenGuard)
    @Patch('updateInfo')
    async updateCanteenInfo(@Request() req: any, @Body() body: UpdateInput): Promise<canteenResponse> {
        return this.canteenService.updateCanteenInfo(req.canteen.id, body);

    }

    @UseGuards(CanteenGuard)
    @Put('addSchools')
    async addSchools(@Request() req: any, @Body() body: any): Promise<canteenResponse> {

        return this.canteenService.addSchools(req.canteen.id, body.school_ids);
    }

    @UseGuards(CanteenGuard)
    @Put('removeSchool')
    async removeSchools(@Request() req: any, @Body() body: any): Promise<canteenResponse> {
        return this.canteenService.removeSchools(req.canteen.id, body.school_ids);
    }

    @UseGuards(CanteenGuard)
    @Delete('remove')
    async removeCanteen(@Request() req: any): Promise<Boolean> {
        return this.canteenService.deleteCanteen(req.canteen.id);
    }

}