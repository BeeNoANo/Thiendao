import { IRecipeData } from './index';

export const WEAPON_RECIPES: IRecipeData[] = [
  {
    id: 'ren_thiet_kiem',
    name: 'Rèn: Thiết Kiếm',
    type: 'Forging',
    description: 'Dùng búa rèn sắt thành kiếm.',
    materials: [
      { itemId: 'thiet_tinh', quantity: 5, consume: true },   // Mất sắt
      { itemId: 'bua_ren', quantity: 1, consume: false }      // Cần búa, rèn xong búa vẫn còn
    ],
    result: { itemId: 'thiet_kiem', quantity: 1 },
    cost: 200,
    successRate: 90
  }
];
