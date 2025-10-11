import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Request, UseGuards } from "@nestjs/common";
import { canteenResponse, CanteenService, loginResponse } from "./canteen.service";
import { Canteen } from "src/schema/canteen.schema";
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

    @Post('login')
    async loginCanteen(@Body() body: any): Promise<loginResponse> {

        return this.canteenService.loginCanteen(body)
    }

    @UseGuards(CanteenGuard)
    @Get('getCanteen')
    async getCanteenById(@Request() req: any): Promise<canteenResponse> {
        return this.canteenService.getCanteenById(req.canteen.id);
    }

    @UseGuards(CanteenGuard)
    @Patch()
    async updateCanteenInfo(@Request() req: any, @Body() body: any) {
        return this.canteenService.updateCanteenInfo(req.canteen.id, body);
    }

    @UseGuards(CanteenGuard)
    @Delete('remove')
    async removeCanteen(@Request() req: any) {
        return this.canteenService.deleteCanteen(req.canteen.id)
    }




}