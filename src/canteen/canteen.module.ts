import { Module, forwardRef } from '@nestjs/common';
import { CanteenService } from './canteen.service';
import { CanteenController } from './canteen.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Canteen, CanteenSchema } from 'src/schema/canteen.schema';
import { JwtModule } from '@nestjs/jwt';
import { CanteenResolver } from './canteen.resolver';
// mohit added these imports
import { StudentModule } from 'src/student/student.module';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { CanteenJwtStrategy } from './canteen-jwt.strategy';
import { OrderModule } from 'src/order/order.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Canteen.name,
        schema: CanteenSchema,
      },
    ]),
    forwardRef(() => OrderModule),
    StudentModule,
    PassportModule.register({ defaultStrategy: 'canteen-jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_CANTEEN_SECRET'),
        signOptions: { expiresIn: '1d' },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [CanteenController],
  providers: [CanteenService, CanteenResolver, CanteenJwtStrategy],
  exports: [CanteenService, CanteenJwtStrategy],
})
export class CanteenModule {}
