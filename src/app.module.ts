import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OrderModule } from './order/order.module';
import { MenuModule } from './menu/menu.module';
import { CanteenModule } from './canteen/canteen.module';
import { StudentModule } from './student/student.module';

@Module({
  imports: [ OrderModule, MenuModule, CanteenModule, StudentModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
