import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderResolver } from './order.resolver';
import { MongooseModule } from '@nestjs/mongoose';
import { Order, OrderSchema } from 'src/schema/orders.schema';
import { JwtAuthGuard } from 'src/student/jwt-auth-guard';
import { Student } from 'src/schema/students.schema';
import { StudentModule } from 'src/student/student.module';
import { Canteen } from 'src/schema/canteen.schema';
import { CanteenModule } from 'src/canteen/canteen.module';
import { JwtStrategy } from 'src/student/jwt-strategy';
import { CanteenJwtStrategy } from 'src/canteen/canteen-jwt.strategy';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Order.name,
        schema: OrderSchema,
      },
    ]),
    StudentModule,
    CanteenModule,
  ],
  controllers: [],
  providers: [OrderResolver, OrderService],
  exports: [OrderService],
})
export class OrderModule {}
