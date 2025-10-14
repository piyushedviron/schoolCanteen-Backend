import { InputType, Field, Float, Int, PartialType } from '@nestjs/graphql';
import { MenuItemInput } from './menu-item-input';

@InputType()
export class UpdateMenuItemInput extends PartialType(MenuItemInput) {
  // All fields from MenuItemInput are now optional
  // This allows partial updates of menu items
}
