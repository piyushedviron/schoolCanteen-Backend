import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { Canteen } from 'src/schema/canteen.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class CanteenJwtStrategy extends PassportStrategy(
  Strategy,
  'canteen-jwt',
) {
  constructor(
    configService: ConfigService,
    @InjectModel(Canteen.name)
    private canteenModel: Model<Canteen>,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_CANTEEN_SECRET')!,
    });
  }

  async validate(payload: any) {
    if (!payload.id || !payload.email) {
      throw new UnauthorizedException('Invalid token payload');
    }
    // console.log(payload);

    const canteen = await this.canteenModel.findOne({
      _id: payload.id,
    });

    // console.log(canteen);

    if (!canteen) {
      throw new UnauthorizedException('Invalid token payload');
    } else {
      return canteen;
    }
  }
}
