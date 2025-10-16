import { Module } from '@nestjs/common';
import { CanteenService } from './canteen.service';
import { CanteenController } from './cantenn.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Canteen, CanteenSchema } from 'src/schema/canteen.schema';
import { JwtModule } from '@nestjs/jwt';
import { CanteenResolver } from './canteen.resolver';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Canteen.name,
        schema: CanteenSchema,
      },
    ]),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_CANTEEN_SECRET,
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [CanteenController],
  providers: [CanteenService, CanteenResolver],
  exports: [CanteenService],
})
export class CanteenModule {}
