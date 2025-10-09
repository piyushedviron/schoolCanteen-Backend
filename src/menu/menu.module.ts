import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Menu, MenuSchema } from '../schema/menu.schema';
import { MenuService } from './menu.service';
import { MenuResolver } from './menu.resolver';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Menu.name, schema: MenuSchema }]),
  ],
  providers: [MenuService, MenuResolver],
  exports: [MenuService],
})
export class MenuModule {}
