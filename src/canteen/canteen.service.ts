import { BadRequestException, ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model, Types } from 'mongoose';
import { CanteenInput } from 'src/Dto/canteen/canteenInput.dto';
import { UpdateInput } from 'src/Dto/canteen/updateInput.dto';
import { Canteen, CanteenSchema } from 'src/schema/canteen.schema';
import * as bcrypt from 'bcrypt'
import { JwtService } from '@nestjs/jwt';
import { LoginResponse } from 'src/Dto/canteen/loginResponse.dto';

export interface canteenResponse {
    message: string,
    data: any,
    error: any
}

export interface loginData {
    email: string,
    password: string
}

// export interface loginResponse {
//     message: string,
//     data: any,
//     accessToken: string,
//     error: any
// }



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

            const data = {
                id: canteen._id,
                canteen_name: canteen.canteen_name,
                email: canteen.email,
                phone_number: canteen.phone_number,
                bank_details: canteen.bank_details,
                location: canteen.location
            }

            return {
                message: "Successfully created Canteen",
                data: data,
                error: null
            }
        } catch (error) {
            console.log(error.message);

            throw new BadRequestException(error.message);

        }
    }

    // assuming for login will get email and password
    async loginCanteen(loginData: loginData): Promise<LoginResponse> {
        try {
            const canteen = await this.canteenModel.findOne(
                { email: loginData.email },
                {
                    _id: 1,
                    canteen_name: 1,
                    email: 1,
                    school_ids: 1,
                    phone_number: 1,
                    bank_details: 1,
                    location: 1
                }
            );

            if (!canteen) {
                throw new ConflictException('Wrong credentials')
            }


            const verifyPassword = await bcrypt.compare(loginData.password, canteen.password)

            if (!verifyPassword) {
                throw new ConflictException('Wrong credentials')
            }

            const payload = {
                id: canteen._id,
                email: canteen.email
            }



            const accessToken = await this.generateAccessToken(payload);



            return {
                data: canteen,
                token: accessToken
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

    async getCanteensBySchoolId(schoolId: string): Promise<canteenResponse> {
        try {
            const canteens = await this.canteenModel.find(
                { school_ids: schoolId },
                {
                    _id: 1,
                    canteen_name: 1,
                    email: 1,
                    school_ids: 1,
                    phone_number: 1,
                    bank_details: 1,
                    location: 1
                }
            );

            if (!canteens || canteens.length === 0) {
                return {
                    message: 'No canteen found for this school',
                    data: [],
                    error: null
                }
            }
            return {
                message: 'Canteens fetched successfully',
                data: canteens,// name ,email,schoolids,number,bankdetails,address
                error: null
            }
        } catch (error) {
            throw new BadRequestException(error.message);
        }
    }

    async getCanteenById(id: string): Promise<canteenResponse> {
        try {

            const objectId = new Types.ObjectId(id);
            const canteen = await this.canteenModel.findById(
                objectId,
                {
                    _id: 1,
                    canteen_name: 1,
                    email: 1,
                    school_ids: 1,
                    phone_number: 1,
                    bank_details: 1,
                    location: 1
                }
            );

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
                {
                    new: true,
                    projection: {
                        canteen_name: 1,
                        email: 1,
                        phone_number: 1,
                        location: 1,
                        _id: 1,
                        bank_details: 1,
                        school_ids: 1
                    },
                }
            )

            if (!updateCanteen) {
                throw new NotFoundException(`Canteen with id ${id} not found`)
            }

            return {
                message: 'Successfully Updated',
                data: updateCanteen,// name ,email,schoolids,number,bankdetails,address
                error: null
            }
        } catch (error) {
            console.log(error.message);
            throw new BadRequestException(error.message);
        }
    }

    async addSchools(id: string, school_ids: [string]): Promise<canteenResponse> {
        try {
            // const canteen = await this.canteenModel.findById(id);
            const canteen = await this.canteenModel.findByIdAndUpdate(
                id,
                {
                    $addToSet: { school_ids: { $each: school_ids } }
                },
                {
                    upsert: true,
                    new: true,
                    projection: {
                        canteen_name: 1,
                        email: 1,
                        phone_number: 1,
                        location: 1,
                        _id: 1,
                        bank_details: 1,
                        school_ids: 1
                    },
                }
            );

            if (!canteen) {
                throw new NotFoundException('Canteen not found')
            }

            return {
                message: "School added successfully",
                data: canteen,
                error: null
            }

        } catch (error) {
            throw new BadRequestException(error.message);
        }
    }

    async removeSchools(id: string, schoolIdsToRemove: [string]): Promise<canteenResponse> {
        try {
            const canteen = await this.canteenModel.findByIdAndUpdate(
                id,
                { $pullAll: { school_ids: schoolIdsToRemove } },
                {
                    new: true,
                    projection: {
                        canteen_name: 1,
                        email: 1,
                        phone_number: 1,
                        location: 1,
                        _id: 1,
                        bank_details: 1,
                        school_ids: 1
                    }
                }
            )

            if (!canteen) {
                throw new NotFoundException('Canteen not updated')
            }

            return {
                message: "School added successfully",
                data: canteen,
                error: null
            }
        } catch (error) {
            throw new BadRequestException(error.message)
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
