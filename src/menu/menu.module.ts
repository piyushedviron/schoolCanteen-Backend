import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Menu, MenuSchema } from '../schema/menu.schema';
import { MenuService } from './menu.service';
import { MenuResolver } from './menu.resolver';
import { CanteenModule } from '../canteen/canteen.module';
import { Student } from 'src/schema/students.schema';
import { StudentModule } from 'src/student/student.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Menu.name, schema: MenuSchema },
    ]),
    CanteenModule,
    StudentModule,
  ],
  providers: [MenuService, MenuResolver],
  exports: [MenuService],
})
export class MenuModule {}
