// src/data/recipes/index.ts
import { ALCHEMY_RECIPES } from './alchemy';
import { WEAPON_RECIPES } from './weapons';
import { ARMOR_RECIPES } from './armors';
import { ITEM_RECIPES } from './items';
export type RecipeType = 'Forging' | 'Alchemy' | 'Talisman' | 'Item';

export interface IRecipeData {
  id: string;
  name: string;
  type: RecipeType;
  description: string;

  materials: Array<{
    itemId: string;
    quantity: number;
    consume: boolean;     // True: Mất sau khi chế. False: Giữ lại (VD: Khuôn đúc, Lò rèn)
  }>;

  result: {
    itemId: string;
    quantity: number;
  };

  cost: number;
  successRate: number;
  reqLevelId?: string;
}

// Gom tất cả lại thành một mảng lớn để Bot dễ tìm kiếm
export const RECIPES: IRecipeData[] = [
  ...ALCHEMY_RECIPES,
  ...WEAPON_RECIPES,
  ...ARMOR_RECIPES,
  ...ITEM_RECIPES
];
