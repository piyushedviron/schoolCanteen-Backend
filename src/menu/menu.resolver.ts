/* eslint-disable no-useless-catch */
import { Resolver, Query, Mutation, Args, ID, Int } from '@nestjs/graphql';
import { MenuService } from './menu.service';
import { CreateMenuInput } from '../dto/menu/inputs/create-menu-input';
import { UpdateMenuInput } from '../dto/menu/inputs/update-menu-input';
import { Menu } from '../schema/menu.schema';
import { MenuItemInput } from '../dto/menu/inputs/menu-item-input';
import { UpdateMenuItemInput } from '../dto/menu/inputs/update-menu-item-input';
import { MenuCategoryInput } from '../dto/menu/inputs/menu-category-input';
import { InternalServerErrorException, UseGuards } from '@nestjs/common';
import { CanteenGuard } from 'src/canteen/canteen.guard';

@Resolver(() => Menu)
export class MenuResolver {
  constructor(private readonly menuService: MenuService) {}

  // @UseGuards(CanteenGuard)
  @Query(() => [Menu])
  async menuByCanteen(
    @Args('canteenId', { type: () => ID }) canteenId: string,
  ) {
    try {
      return await this.menuService.getMenuByCanteen(canteenId);
    } catch (error) {
      throw error;
    }
  }

  @Mutation(() => Menu)
  async createMenu(@Args('input') input: CreateMenuInput) {
    try {
      return await this.menuService.createMenu(input);
    } catch (error) {
      throw error;
    }
  }

  @Mutation(() => Menu)
  async updateMenu(@Args('input') input: UpdateMenuInput) {
    try {
      return await this.menuService.updateMenu(input);
    } catch (error) {
      throw error;
    }
  }

  @Mutation(() => Menu)
  async deleteMenu(@Args('id', { type: () => ID }) id: string) {
    try {
      return await this.menuService.deleteMenu(id);
    } catch (error) {
      throw error;
    }
  }

  @Mutation(() => Menu)
  async addCategory(
    @Args('menuId', { type: () => ID }) menuId: string,
    @Args('category') category: MenuCategoryInput,
  ) {
    try {
      return await this.menuService.addCategory(menuId, category);
    } catch (error) {
      throw error;
    }
  }

  @Mutation(() => Menu)
  async addItemToCategory(
    @Args('menuId', { type: () => ID }) menuId: string,
    @Args('categoryName') categoryName: string,
    @Args('item') item: MenuItemInput,
  ) {
    try {
      return await this.menuService.addItemToCategory(
        menuId,
        categoryName,
        item,
      );
    } catch (error) {
      throw error;
    }
  }

  @Mutation(() => Menu)
  async removeItemFromCategory(
    @Args('menuId', { type: () => ID }) menuId: string,
    @Args('categoryName') categoryName: string,
    @Args('itemName') itemName: string,
  ) {
    try {
      return await this.menuService.removeItemFromCategory(
        menuId,
        categoryName,
        itemName,
      );
    } catch (error) {
      throw error;
    }
  }

  @Mutation(() => Menu)
  async removeItemFromCategoryById(
    @Args('menuId', { type: () => ID }) menuId: string,
    @Args('categoryName') categoryName: string,
    @Args('itemId', { type: () => ID }) itemId: string,
  ) {
    try {
      return await this.menuService.removeItemFromCategoryById(
        menuId,
        categoryName,
        itemId,
      );
    } catch (error) {
      throw error;
    }
  }

  @Mutation(() => Menu)
  async removeSchoolFromMenu(
    @Args('menuId', { type: () => ID }) menuId: string,
    @Args('schoolId', { type: () => ID }) schoolId: string,
  ) {
    try {
      return await this.menuService.removeSchoolFromMenu(menuId, schoolId);
    } catch (error) {
      throw error;
    }
  }

  @Mutation(() => Menu)
  async updateItemQuantity(
    @Args('menuId', { type: () => ID }) menuId: string,
    @Args('categoryName') categoryName: string,
    @Args('itemId', { type: () => ID }) itemId: string,
    @Args('newQuantity', { type: () => Int }) newQuantity: number,
  ) {
    try {
      return await this.menuService.updateItemQuantity(
        menuId,
        categoryName,
        itemId,
        newQuantity,
      );
    } catch (error) {
      throw error;
    }
  }

  @Mutation(() => Menu)
  async updateItemInCategory(
    @Args('menuId', { type: () => ID }) menuId: string,
    @Args('categoryName') categoryName: string,
    @Args('itemId', { type: () => ID }) itemId: string,
    @Args('updateData') updateData: UpdateMenuItemInput,
  ) {
    try {
      return await this.menuService.updateItemInCategory(
        menuId,
        categoryName,
        itemId,
        updateData,
      );
    } catch (error) {
      throw error;
    }
  }
}
