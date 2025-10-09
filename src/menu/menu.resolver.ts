import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { MenuService } from './menu.service';
import { CreateMenuInput } from '../dto/menu/inputs/create-menu-input';
import { UpdateMenuInput } from '../dto/menu/inputs/update-menu-input';
import { MenuType } from '../dto/menu/outputs/menu-type';
import { MenuItemInput } from '../dto/menu/inputs/menu-item-input';

@Resolver(() => MenuType)
export class MenuResolver {
  constructor(private readonly menuService: MenuService) {}

  @Query(() => MenuType)
  menuByCanteen(@Args('canteenId', { type: () => ID }) canteenId: string) {
    return this.menuService.getMenuByCanteen(canteenId);
  }

  @Mutation(() => MenuType)
  createMenu(@Args('input') input: CreateMenuInput) {
    return this.menuService.createMenu(input);
  }

  @Mutation(() => MenuType)
  updateMenu(@Args('input') input: UpdateMenuInput) {
    return this.menuService.updateMenu(input);
  }

  @Mutation(() => MenuType)
  deleteMenu(@Args('id', { type: () => ID }) id: string) {
    return this.menuService.deleteMenu(id);
  }

  @Mutation(() => MenuType)
  addSchool(
    @Args('menuId', { type: () => ID }) menuId: string,
    @Args('schoolId', { type: () => ID }) schoolId: string,
  ) {
    return this.menuService.addSchool(menuId, schoolId);
  }

  @Mutation(() => MenuType)
  removeSchool(
    @Args('menuId', { type: () => ID }) menuId: string,
    @Args('schoolId', { type: () => ID }) schoolId: string,
  ) {
    return this.menuService.removeSchool(menuId, schoolId);
  }

  @Mutation(() => MenuType)
  addItem(
    @Args('menuId', { type: () => ID }) menuId: string,
    @Args('item') item: MenuItemInput,
  ) {
    return this.menuService.addItem(menuId, item);
  }

  @Mutation(() => MenuType)
  updateItem(
    @Args('menuId', { type: () => ID }) menuId: string,
    @Args('itemId', { type: () => ID }) itemId: string,
    @Args('item') item: MenuItemInput,
  ) {
    return this.menuService.updateItem(menuId, itemId, item);
  }

  @Mutation(() => MenuType)
  removeItem(
    @Args('menuId', { type: () => ID }) menuId: string,
    @Args('itemId', { type: () => ID }) itemId: string,
  ) {
    return this.menuService.removeItem(menuId, itemId);
  }
}
