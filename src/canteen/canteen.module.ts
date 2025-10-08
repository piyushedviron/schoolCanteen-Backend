import { Module } from '@nestjs/common';
import { CanteenService } from './canteen.service';

@Module({
  providers: [CanteenService]
})
export class CanteenModule {}
