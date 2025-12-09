import { IRecipeData } from './index';

export const ALCHEMY_RECIPES: IRecipeData[] = [
  {
    id: 'luyen_truc_co_dan',
    name: 'Luyện: Trúc Cơ Đan',
    type: 'Alchemy',
    description: 'Dùng đan lô để luyện chế Trúc Cơ Đan.',
    materials: [
      { itemId: 'huyet_sam', quantity: 10, consume: true },      // Mất dược liệu
      { itemId: 'yeu_dan_so_ky', quantity: 1, consume: true },   // Mất yêu đan
      { itemId: 'dan_lo_so_cap', quantity: 1, consume: false }   // Cần có Đan Lô trong túi, nhưng không mất
    ],
    result: { itemId: 'truc_co_dan', quantity: 1 },
    cost: 1000,
    successRate: 70,
    reqLevelId: '1_10'
  },
  // Thêm các công thức đan dược khác...
];
