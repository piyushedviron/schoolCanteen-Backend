/* eslint-disable no-useless-catch */
import {
  Resolver,
  Query,
  Mutation,
  Args,
  ID,
  Int,
  Context,
} from '@nestjs/graphql';
import { UseGuards, InternalServerErrorException } from '@nestjs/common';
import { MenuService } from './menu.service';
import { CreateMenuInput } from '../dto/menu/inputs/create-menu-input';
import { UpdateMenuInput } from '../dto/menu/inputs/update-menu-input';
import { Menu, PaginatedMenuResponse } from '../schema/menu.schema';
import { MenuItemInput } from '../dto/menu/inputs/menu-item-input';
import { UpdateMenuItemInput } from '../dto/menu/inputs/update-menu-item-input';
import { MenuCategoryInput } from '../dto/menu/inputs/menu-category-input';
import { CanteenGuard } from 'src/canteen/canteen.guard';
import { CanteenJwtAuthGuard } from '../canteen/canteen-jwt-auth.guard';
import { CurrentCanteen } from '../canteen/current-canteen.decorator';

@Resolver(() => Menu)
export class MenuResolver {
  constructor(private readonly menuService: MenuService) {}

  // @UseGuards(CanteenJwtAuthGuard)
  //how to get id for this request
  @Query(() => PaginatedMenuResponse)
  async menuByCanteen(
    // @CurrentCanteen() canteen: any,
    @Args('page', { type: () => Int, nullable: true, defaultValue: 1 })
    page: number,
    @Args('limit', { type: () => Int, nullable: true, defaultValue: 10 })
    limit: number,
    @Args('canteenId', { type: () => ID }) canteenId: string,
  ) {
    try {
      const response = await this.menuService.getMenuByCanteen(
        canteenId,
        page,
        limit,
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  @UseGuards(CanteenJwtAuthGuard)
  @Query(() => PaginatedMenuResponse)
  async menuBySchoolIdForCanteen(
    @CurrentCanteen() canteen: any,
    @Args('page', { type: () => Int, nullable: true, defaultValue: 1 })
    page: number,
    @Args('limit', { type: () => Int, nullable: true, defaultValue: 10 })
    limit: number,
    @Args('schoolId', { type: () => String }) schoolId: string,
  ) {
    try {
      const canteenId = canteen._id;

      if (!canteenId) {
        throw new Error('Canteen not authenticated');
      }
      const menu = await this.menuService.getMenuByCanteenAndSchool(
        canteenId,
        schoolId,
        page,
        limit,
      );
      console.log('🚀 ~ MenuResolver ~ menuBySchoolIdForCanteen ~ menu:', menu);
      return menu;
    } catch (error) {
      throw error;
    }
  }

  @UseGuards(CanteenJwtAuthGuard)
  @Mutation(() => Menu)
  async createMenu(
    @Args('input') input: CreateMenuInput,
    @CurrentCanteen() canteen: any,
  ) {
    try {
      console.log("🚀 ~ MenuResolver ~ createMenu ~ canteen:", canteen)
      return await this.menuService.createMenu(input, canteen._id);
    } catch (error) {
      throw error;
    }
  }

  @UseGuards(CanteenJwtAuthGuard)
  @Mutation(() => Menu)
  async updateMenu(
    @Args('input') input: UpdateMenuInput,
    @CurrentCanteen() canteen: any,
  ) {
    try {
      console.log(input);
      return await this.menuService.updateMenu(input, canteen._id);
    } catch (error) {
      throw error;
    }
  }

  @UseGuards(CanteenJwtAuthGuard)
  @Mutation(() => Menu)
  async deleteMenu(@Args('id', { type: () => ID }) id: string) {
    try {
      return await this.menuService.deleteMenu(id);
    } catch (error) {
      throw error;
    }
  }

  @UseGuards(CanteenJwtAuthGuard)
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

  @UseGuards(CanteenJwtAuthGuard)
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

  @UseGuards(CanteenJwtAuthGuard)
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

  @UseGuards(CanteenJwtAuthGuard)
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

  @UseGuards(CanteenJwtAuthGuard)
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

  @UseGuards(CanteenJwtAuthGuard)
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

  @UseGuards(CanteenJwtAuthGuard)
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
