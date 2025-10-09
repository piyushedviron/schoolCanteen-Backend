/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Menu } from '../schema/menu.schema';
import { CreateMenuInput } from '../dto/menu/inputs/create-menu-input';
import { UpdateMenuInput } from '../dto/menu/inputs/update-menu-input';
import { MenuItemInput } from '../dto/menu/inputs/menu-item-input';

@Injectable()
export class MenuService {
  constructor(@InjectModel(Menu.name) private menuModel: Model<Menu>) {}

  /** Create a menu */
  async createMenu(data: CreateMenuInput): Promise<Menu> {
    const existingMenu = await this.menuModel.findOne({
      canteenId: new Types.ObjectId(data.canteenId),
    });
    if (existingMenu) throw new Error('Menu for this canteen already exists');

    const menu = new this.menuModel({
      canteenId: new Types.ObjectId(data.canteenId),
      trusteeId: new Types.ObjectId(data.trusteeId),
      schoolIds: data.schoolIds.map((id) => new Types.ObjectId(id)),
      items: data.items.map((i) => ({
        ...i,
        categoryId: new Types.ObjectId(i.categoryId),
      })),
    });

    return menu.save();
  }

  /** Get menu of a canteen */
  async getMenuByCanteen(canteenId: string): Promise<Menu> {
    const menu = await this.menuModel.findOne({
      canteenId: new Types.ObjectId(canteenId),
    });
    if (!menu) throw new NotFoundException('Menu not found');
    return menu;
  }

  /** Update menu-level info (not items) */
  async updateMenu(data: UpdateMenuInput): Promise<Menu> {
    const menu = await this.menuModel.findById(data.id);
    if (!menu) throw new NotFoundException('Menu not found');

    if (data.schoolIds && data.schoolIds.length > 0) {
      const newIds = data.schoolIds.map((id) => new Types.ObjectId(id));
      const existingIds = menu.schoolIds.map((id) => id.toString());

      newIds.forEach((newId) => {
        if (!existingIds.includes(newId.toString())) {
          menu.schoolIds.push(newId);
        }
      });
    }

    if (data.trusteeId) menu.trusteeId = new Types.ObjectId(data.trusteeId);
    if (data.canteenId) menu.canteenId = new Types.ObjectId(data.canteenId);

    return menu.save();
  }

  /** Delete menu */
  async deleteMenu(id: string): Promise<Menu> {
    const menu = await this.menuModel.findByIdAndDelete(new Types.ObjectId(id));
    if (!menu) throw new NotFoundException('Menu not found');
    return menu;
  }

  /** Add a school to menu */
  async addSchool(menuId: string, schoolId: string) {
    const menu = await this.menuModel.findById(new Types.ObjectId(menuId));
    if (!menu) throw new NotFoundException('Menu not found');

    const schoolObjectId = new Types.ObjectId(schoolId);
    const alreadyExists = menu.schoolIds.some(
      (id) => id.toString() === schoolObjectId.toString(),
    );

    if (!alreadyExists) menu.schoolIds.push(schoolObjectId);

    return menu.save();
  }

  /** Remove a school from menu */
  async removeSchool(menuId: string, schoolId: string) {
    const menu = await this.menuModel.findById(new Types.ObjectId(menuId));
    if (!menu) throw new NotFoundException('Menu not found');

    menu.schoolIds = menu.schoolIds.filter((id) => id.toString() !== schoolId);

    return menu.save();
  }

  /** Add item to menu */
  async addItem(menuId: string, item: MenuItemInput) {
    const menu = await this.menuModel.findOne({
      _id: new Types.ObjectId(menuId),
    });
    if (!menu) throw new NotFoundException('Menu not found');

    menu.items.push({
      ...item,
      categoryId: new Types.ObjectId(item.categoryId),
    });

    return menu.save();
  }

  /** Update item in menu */
  async updateItem(
    menuId: string,
    itemId: string,
    data: MenuItemInput,
  ): Promise<Menu> {
    const menu = await this.menuModel.findOne({
      _id: new Types.ObjectId(menuId),
    });
    if (!menu) throw new NotFoundException('Menu not found');

    const item = menu.items.id(new Types.ObjectId(itemId));
    if (!item) throw new NotFoundException('Item not found');

    item.name = data.name ?? item.name;
    item.price = data.price ?? item.price;
    item.description = data.description ?? item.description;
    item.isVegetarian = data.isVegetarian ?? item.isVegetarian;
    item.categoryId = data.categoryId
      ? new Types.ObjectId(data.categoryId)
      : item.categoryId;

    return menu.save();
  }

  /** Remove item from menu */
  async removeItem(menuId: string, itemId: string) {
    const menu = await this.menuModel.findOne({
      _id: new Types.ObjectId(menuId),
    });
    if (!menu) throw new NotFoundException('Menu not found');

    menu.items.pull({ _id: new Types.ObjectId(itemId) });
    return menu.save();
  }
}
