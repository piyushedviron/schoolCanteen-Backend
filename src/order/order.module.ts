import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderResolver } from './order.resolver';
import { MongooseModule } from '@nestjs/mongoose';
import { Order, OrderSchema } from 'src/schema/orders.schema';
import { CanteenModule } from 'src/canteen/canteen.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Order.name,
        schema: OrderSchema,
      },
    ]),
    CanteenModule,
  ],
  controllers: [],
  providers: [OrderResolver, OrderService],
})
export class OrderModule {}
