import { BadRequestException, ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model, Types } from 'mongoose';
import { CanteenInput } from 'src/Dto/canteen/canteenInput.dto';
import { UpdateInput } from 'src/Dto/canteen/updateInput.dto';
import { Canteen, CanteenSchema } from 'src/schema/canteen.schema';
import * as bcrypt from 'bcrypt'
import { JwtService } from '@nestjs/jwt';

export interface canteenResponse {
    message: string,
    data: any,
    error: any
}

export interface loginData {
    email: string,
    password: string
}

export interface loginResponse {
    message: string,
    data: any,
    accessToken: string,
    error: any
}

@Injectable()
export class CanteenService {

    constructor(
        @InjectModel(Canteen.name)
        private canteenModel: Model<Canteen>,
        private readonly jwtService: JwtService
    ) { }

    async generateAccessToken(payload: any): Promise<string> {
        const accessToken = await this.jwtService.signAsync(payload, { secret: process.env.JWT_CANTEEN_SECRET })
        return accessToken
    }

    async createCanteen(canteenInput: CanteenInput): Promise<canteenResponse> {
        try {

            const isEmailAlreadyRegistered = await this.canteenModel.findOne({ email: canteenInput.email })

            if (isEmailAlreadyRegistered) {
                return {
                    message: "Email already Registered",
                    data: null,
                    error: null,
                }
            }

            const canteen = await this.canteenModel.create({
                ...canteenInput
            })

            if (!canteen) {
                throw new NotFoundException(`Canteen is not created`)
            }

            return {
                message: "Successfully created Canteen",
                data: canteen,
                error: null
            }
        } catch (error) {
            console.log(error.message);

            throw new BadRequestException(error.message);

        }
    }

    // assuming for login will get email and password
    async loginCanteen(loginData: loginData): Promise<loginResponse> {
        try {
            const findCanteen = await this.canteenModel.findOne({ email: loginData.email });

            if (!findCanteen) {
                throw new ConflictException('Wrong credentials')
            }


            const verifyPassword = await bcrypt.compare(loginData.password, findCanteen.password)

            if (!verifyPassword) {
                throw new ConflictException('Wrong credentials')
            }

            const payload = {
                id: findCanteen._id,
                email: findCanteen.email
            }

            const accessToken = await this.generateAccessToken(payload);

            return {
                message: "Successfully login",
                data: findCanteen,
                accessToken,
                error: null
            }

            // findCanteen.verifyPassword(loginData.password);

        } catch (error) {
            // console.log()
            throw new BadRequestException(error.message);
        }
    }

    async validateCanteen(token: string): Promise<any | null> {
        try {
            const decodedPayload = await this.jwtService.verifyAsync(token, { secret: process.env.JWT_CANTEEN_SECRET })

            const canteen = await this.canteenModel.findById(decodedPayload.id);

            if (!canteen) {
                throw new NotFoundException('Canteen not found')
            }
            return canteen;
        } catch (error) {
            console.log(error.message)

            return null;
        }
    }

    async getCanteenById(id: string): Promise<canteenResponse> {
        try {

            const objectId = new Types.ObjectId(id);
            const canteen = await this.canteenModel.findById(objectId);

            if (!canteen) {
                throw new NotFoundException(`Canteen with id ${id} not found`)
            }

            return {
                message: 'Successfully fetched Canteen',
                data: canteen,
                error: null
            }
        } catch (error) {
            console.log(error.message)
            throw new BadRequestException(error.message);

        }

    }

    async updateCanteenInfo(id: string, updateCanteenInput: UpdateInput): Promise<canteenResponse> {

        try {
            const updateCanteen = await this.canteenModel.findByIdAndUpdate(
                id,
                updateCanteenInput,
                { new: true }
            )

            if (!updateCanteen) {
                throw new NotFoundException(`Canteen with id ${id} not found`)
            }

            return {
                message: 'Successfully Updated',
                data: updateCanteen,
                error: null
            }
        } catch (error) {
            console.log(error.message);
            return {
                message: 'Internal server error',
                data: null,
                error: error
            }
        }
    }

    async deleteCanteen(id: string): Promise<Boolean> {
        try {
            const canteen = await this.canteenModel.findByIdAndDelete(id);

            if (!canteen) {
                throw new NotFoundException(`Canteen with id ${id} not found`)
            }
            return true;
        } catch (error) {
            console.log(error.message);

            return false;
        }
    }


}
