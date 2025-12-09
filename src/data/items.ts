export type ItemType = 'Consumable' | 'Weapon' | 'Armor' | 'Accessory' | 'Material' | 'Special';

export interface IItemData {
  id: string;
  icon: string; // Full string: <:Name:ID>
  name: string;
  type: ItemType;
  description: string;
  price: number;
  stats?: {
    attack?: number; // Sát thương
    defense?: number; // Giáp
    healHp?: number; // Hồi máu
    addExp?: number; // Tăng tu vi
    breakthroughRate?: number; // Tăng % đột phá
  };
}

export const ITEMS: Record<string, IItemData> = {
  // --- ĐAN DƯỢC ---
  'truc_co_dan': {
    id: 'truc_co_dan',
    icon: '<:TrucCoDan:1441820521195901081>',
    name: 'Trúc Cơ Đan',
    type: 'Consumable',
    description: 'Đan dược trứ danh, tăng tỉ lệ đột phá lên Trúc Cơ.',
    price: 10000,
    stats: { breakthroughRate: 20 }
  },
  'hoi_huyet_dan': {
    id: 'hoi_huyet_dan',
    icon: '💊',
    name: 'Hồi Huyết Đan',
    type: 'Consumable',
    description: 'Hồi phục một lượng nhỏ sinh mệnh.',
    price: 500,
    stats: { healHp: 500 }
  },

  // --- VŨ KHÍ ---
  'thiet_kiem': {
    id: 'thiet_kiem',
    icon: '⚔️',
    name: 'Thiết Kiếm',
    type: 'Weapon',
    description: 'Thanh kiếm sắt cùn của phàm nhân.',
    price: 500,
    stats: { attack: 10 }
  },

  // --- VẬT PHẨM ĐẶC BIỆT ---
  'dinh_tinh_tin_vat': {
    id: 'dinh_tinh_tin_vat',
    icon: '💍',
    name: 'Định Tình Tín Vật',
    type: 'Special',
    description: 'Vật phẩm cầu hôn đạo lữ.',
    price: 50000
  },
  'song_tu_lenh': {
    id: 'song_tu_lenh',
    icon: '📜',
    name: 'Song Tu Lệnh',
    type: 'Special',
    description: 'Song tu không cần đối phương đồng ý.',
    price: 20000
  }
};
