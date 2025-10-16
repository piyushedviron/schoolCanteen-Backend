import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Menu, MenuSchema } from '../schema/menu.schema';
import { MenuService } from './menu.service';
import { MenuResolver } from './menu.resolver';
import { CanteenService } from 'src/canteen/canteen.service';
import { CanteenModule } from 'src/canteen/canteen.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Menu.name, schema: MenuSchema }]),
    CanteenModule,
  ],
  providers: [MenuService, MenuResolver],
  exports: [MenuService],
})
export class MenuModule {}
