/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Menu } from '../schema/menu.schema';
import { CreateMenuInput } from '../dto/menu/inputs/create-menu-input';
import { UpdateMenuInput } from '../dto/menu/inputs/update-menu-input';
import { MenuCategoryInput } from '../dto/menu/inputs/menu-category-input';
import { MenuItemInput } from '../dto/menu/inputs/menu-item-input';
import { UpdateMenuItemInput } from '../dto/menu/inputs/update-menu-item-input';

@Injectable()
export class MenuService {
  constructor(@InjectModel(Menu.name) private menuModel: Model<Menu>) {}

  /** Validate item */
  private validateItem(item: MenuItemInput): void {
    if (
      item.quantity !== undefined &&
      item.quantity !== null &&
      item.quantity < 0
    ) {
      throw new BadRequestException(
        `Item "${item.name}" quantity cannot be negative`,
      );
    }
  }

  /** Transform item input to item object */
  private transformItem(item: MenuItemInput) {
    this.validateItem(item);
    return {
      name: item.name,
      price: item.price,
      isAvailable: item.isAvailable ?? true,
      quantity: item.quantity,
      description: item.description,
      imageUrl: item.imageUrl,
      isVegetarian: item.isVegetarian,
    };
  }

  /** Create a menu */
  async createMenu(data: CreateMenuInput, canteenId: string): Promise<Menu> {
    try {
      const menu = new this.menuModel({
        canteenId: new Types.ObjectId(canteenId),
        trusteeId: new Types.ObjectId(data.trusteeId),
        schoolIds: data.schoolIds.map((id) => new Types.ObjectId(id)),
        categories: data.categories.map((cat) => ({
          name: cat.name,
          items: cat.items.map((item) => this.transformItem(item)),
        })),
      });

      return await menu.save();
    } catch (error) {
      throw new InternalServerErrorException(
        `Failed to create menu: ${error.message}`,
      );
    }
  }

  /** Get all menus by canteen with pagination */
  async getMenuByCanteen(
    canteenId: string,
    page: number = 1,
    limit: number = 10,
  ): Promise<{
    menus: Menu[];
    pagination: {
      currentPage: number;
      pageSize: number;
      totalPages: number;
      totalItems: number;
      hasNextPage: boolean;
      hasPreviousPage: boolean;
    };
  }> {
    try {
      // Validate pagination parameters
      console.log(canteenId);
      const currentPage = Math.max(1, page);
      const pageSize = Math.max(1, Math.min(100, limit)); // Max 100 items per page

      // Get total count
      const totalItems = await this.menuModel.countDocuments({
        canteenId: new Types.ObjectId(canteenId),
      });

      // Calculate pagination metadata
      const totalPages = Math.ceil(totalItems / pageSize);
      const skip = (currentPage - 1) * pageSize;

      // Fetch paginated menus
      const menus = await this.menuModel
        .find({ canteenId: new Types.ObjectId(canteenId) })
        .skip(skip)
        .limit(pageSize)
        .sort({ createdAt: -1 }); 

      return {
        menus,
        pagination: {
          currentPage,
          pageSize,
          totalPages,
          totalItems,
          hasNextPage: currentPage < totalPages,
          hasPreviousPage: currentPage > 1,
        },
      };
    } catch (error) {
      throw new InternalServerErrorException(
        `Failed to get menus: ${error.message}`,
      );
    }
  }


async getMenuByCanteenAndSchool(
  canteenId: string,
  schoolId: string,
  page: number,
  limit: number,
) {
  const skip = (page - 1) * limit;

  // Convert string IDs to ObjectId
  const canteenObjectId = new Types.ObjectId(canteenId);
  const schoolObjectId = new Types.ObjectId(schoolId);

  const filter = {
    canteenId: canteenObjectId,
    schoolIds: { $in: [schoolObjectId] },
  };

  const totalItems = await this.menuModel.countDocuments(filter);
  const totalPages = Math.ceil(totalItems / limit);

  const menus = await this.menuModel
    .find(filter)
    .skip(skip)
    .limit(limit)
    .exec();

  return {
    menus,
    pagination: {
      currentPage: page,
      pageSize: limit,
      totalPages,
      totalItems,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
}

  /** Update menu-level info */
  async updateMenu(data: UpdateMenuInput, canteenId: string): Promise<Menu> {
    try {
      const menu = await this.menuModel.findById(data.id);
      if (!menu) throw new NotFoundException('Menu not found');
      console.log(menu.canteenId, canteenId);

      // Verify the menu belongs to the authenticated canteen
      if (menu.canteenId.toString() !== canteenId.toString()) {
        throw new BadRequestException(
          'You do not have permission to update this menu',
        );
      }

      if (data.schoolIds?.length) {
        const newIds = data.schoolIds.map((id) => new Types.ObjectId(id));
        const existingIds = menu.schoolIds.map((id) => id.toString());
        newIds.forEach((newId) => {
          if (!existingIds.includes(newId.toString())) {
            menu.schoolIds.push(newId);
          }
        });
      }

      if (data.trusteeId) menu.trusteeId = new Types.ObjectId(data.trusteeId);

      return await menu.save();
    } catch (error) {
      if (
        error instanceof NotFoundException ||
        error instanceof BadRequestException
      )
        throw error;
      throw new InternalServerErrorException(
        `Failed to update menu: ${error.message}`,
      );
    }
  }

  /** Delete menu */
  async deleteMenu(id: string): Promise<Menu> {
    try {
      const menu = await this.menuModel.findByIdAndDelete(
        new Types.ObjectId(id),
      );
      if (!menu) throw new NotFoundException('Menu not found');
      return menu;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException(
        `Failed to delete menu: ${error.message}`,
      );
    }
  }

  /** Add new category */
  async addCategory(
    menuId: string,
    category: MenuCategoryInput,
  ): Promise<Menu> {
    try {
      const menu = await this.menuModel.findById(menuId);
      if (!menu) throw new NotFoundException('Menu not found');

      menu.categories.push({
        name: category.name,
        items: category.items.map((item) => this.transformItem(item)),
      });

      return await menu.save();
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException(
        `Failed to add category: ${error.message}`,
      );
    }
  }

  /** Add new item inside an existing category */
  async addItemToCategory(
    menuId: string,
    categoryName: string,
    item: MenuItemInput,
  ): Promise<Menu> {
    try {
      const menu = await this.menuModel.findById(menuId);
      if (!menu) throw new NotFoundException('Menu not found');

      const category = menu.categories.find((c) => c.name === categoryName);
      if (!category) throw new NotFoundException('Category not found');

      category.items.push(this.transformItem(item));

      return await menu.save();
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException(
        `Failed to add item to category: ${error.message}`,
      );
    }
  }

  /** Remove item from category by name */
  async removeItemFromCategory(
    menuId: string,
    categoryName: string,
    itemName: string,
  ): Promise<Menu> {
    try {
      const menu = await this.menuModel.findById(menuId);
      if (!menu) throw new NotFoundException('Menu not found');
      categoryName = categoryName.toLowerCase();
      const category = menu.categories.find(
        (c) => c.name.toLowerCase() === categoryName,
      );
      if (!category) throw new NotFoundException('Category not found');
      itemName = itemName.toLowerCase();
      category.items = category.items.filter(
        (i) => i.name.toLowerCase() !== itemName,
      );

      return await menu.save();
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException(
        `Failed to remove item from category: ${error.message}`,
      );
    }
  }

  /** Remove item from category by ID */
  async removeItemFromCategoryById(
    menuId: string,
    categoryName: string,
    itemId: string,
  ): Promise<Menu> {
    try {
      const menu = await this.menuModel.findById(menuId);
      if (!menu) throw new NotFoundException('Menu not found');

      const category = menu.categories.find((c) => c.name === categoryName);
      if (!category) throw new NotFoundException('Category not found');

      category.items = category.items.filter(
        (i) => i._id?.toString() !== itemId,
      );

      return await menu.save();
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException(
        `Failed to remove item from category by ID: ${error.message}`,
      );
    }
  }

  /** Remove school from menu by ID */
  async removeSchoolFromMenu(menuId: string, schoolId: string): Promise<Menu> {
    try {
      const menu = await this.menuModel.findById(menuId);
      if (!menu) throw new NotFoundException('Menu not found');

      const schoolObjectId = new Types.ObjectId(schoolId);
      const initialLength = menu.schoolIds.length;

      menu.schoolIds = menu.schoolIds.filter(
        (id) => id.toString() !== schoolObjectId.toString(),
      );

      if (menu.schoolIds.length === initialLength) {
        throw new NotFoundException(
          `School with ID ${schoolId} not found in this menu`,
        );
      }

      return await menu.save();
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException(
        `Failed to remove school from menu: ${error.message}`,
      );
    }
  }

  /** Update item quantity */
  async updateItemQuantity(
    menuId: string,
    categoryName: string,
    itemId: string,
    newQuantity: number,
  ): Promise<Menu> {
    try {
      const menu = await this.menuModel.findById(menuId);
      if (!menu) throw new NotFoundException('Menu not found');

      const category = menu.categories.find((c) => c.name === categoryName);
      if (!category) throw new NotFoundException('Category not found');

      const item = category.items.find((i) => i._id?.toString() === itemId);
      if (!item) throw new NotFoundException('Item not found');

      if (newQuantity < 0) {
        throw new BadRequestException('Quantity cannot be negative');
      }

      item.quantity = newQuantity;

      return await menu.save();
    } catch (error) {
      if (
        error instanceof NotFoundException ||
        error instanceof BadRequestException
      )
        throw error;
      throw new InternalServerErrorException(
        `Failed to update item quantity: ${error.message}`,
      );
    }
  }

  /** Update item in category */
  async updateItemInCategory(
    menuId: string,
    categoryName: string,
    itemId: string,
    updateData: UpdateMenuItemInput,
  ): Promise<Menu> {
    try {
      const menu = await this.menuModel.findById(menuId);
      if (!menu) throw new NotFoundException('Menu not found');

      const category = menu.categories.find((c) => c.name === categoryName);
      if (!category) throw new NotFoundException('Category not found');

      const item = category.items.find((i) => i._id?.toString() === itemId);
      if (!item) throw new NotFoundException('Item not found');

      // Validate quantity if provided
      if (
        updateData.quantity !== undefined &&
        updateData.quantity !== null &&
        updateData.quantity < 0
      ) {
        throw new BadRequestException('Quantity cannot be negative');
      }

      // Update only provided fields
      if (updateData.name !== undefined) item.name = updateData.name;
      if (updateData.price !== undefined) item.price = updateData.price;
      if (updateData.isAvailable !== undefined)
        item.isAvailable = updateData.isAvailable;
      if (updateData.quantity !== undefined)
        item.quantity = updateData.quantity;
      if (updateData.description !== undefined)
        item.description = updateData.description;
      if (updateData.imageUrl !== undefined)
        item.imageUrl = updateData.imageUrl;
      if (updateData.isVegetarian !== undefined)
        item.isVegetarian = updateData.isVegetarian;

      return await menu.save();
    } catch (error) {
      if (
        error instanceof NotFoundException ||
        error instanceof BadRequestException
      )
        throw error;
      throw new InternalServerErrorException(
        `Failed to update item in category: ${error.message}`,
      );
    }
  }
}
