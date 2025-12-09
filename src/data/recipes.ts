// src/data/recipes.ts

export type RecipeType = 'Forging' | 'Alchemy';

export interface IRecipeData {
  id: string;
  name: string;
  type: RecipeType;       // Rèn hay Luyện
  description: string;

  // Nguyên liệu yêu cầu
  materials: Array<{
    itemId: string;       // ID nguyên liệu (phải có trong items.ts)
    quantity: number;     // Số lượng
    consume: boolean;     // Dùng 1 lần hay không (Nếu không có thể tái sử dụng)
  }>;

  // Kết quả nhận được
  result: {
    itemId: string;       // ID thành phẩm
    quantity: number;
  };

  // Chi phí & Điều kiện
  cost: number;           // Tốn linh thạch để chế
  successRate: number;    // Tỉ lệ thành công (0-100%)
  reqLevelId?: string;    // Yêu cầu cảnh giới tối thiểu (VD: Phải là Trúc Cơ mới luyện được đan này)
}

export const RECIPES: IRecipeData[] = [
  // --- CÔNG THỨC LUYỆN ĐAN (ALCHEMY) ---

];
