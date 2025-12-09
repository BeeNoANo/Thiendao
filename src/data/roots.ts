// src/data/traits.ts

export interface ITraitData {
  id: string;
  name: string;
  description: string;
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Legendary' | 'Mythical';
  statsBonus: {
    hp?: number;        // Sinh mệnh lực
    mana?: number;      // Linh lực
    strength?: number;  // Sức mạnh công kích vật lý
    defense?: number;   // Khả năng hộ thể
    agility?: number;   // Thân pháp (Quyết định ra đòn trước)
    luck?: number;      // Khí vận (Cực quan trọng cho drop rate/critical)
    buffRate?: number;  // Tốc độ hấp thu linh khí (Base = 1.0)
  };
}

// ==========================================
// 1. LINH CĂN (SPIRIT ROOTS) - CÁI GỐC CỦA TU HÀNH
// Linh căn quyết định tốc độ tu luyện (buffRate) và lượng Mana cơ bản.
// ==========================================

export const SPIRIT_ROOTS: ITraitData[] = [
  // --- HẠ PHẨM ---
  {
    id: 'phe_linh_can',
    name: 'Phế Linh Căn',
    description: 'Kinh mạch tắc nghẽn, ngũ hành thiếu hụt. Con đường tu tiên gần như vô vọng.',
    rarity: 'Common',
    statsBonus: { buffRate: 0.1, hp: 5, strength: 1, luck: -5 }
  },
  {
    id: 'tap_linh_can',
    name: 'Tạp Linh Căn',
    description: 'Ngũ hành hỗn loạn (4-5 hệ), linh khí vào người mười phần mất chín.',
    rarity: 'Common',
    statsBonus: { buffRate: 0.5, hp: 20, mana: 10 }
  },

  // --- TRUNG PHẨM ---
  {
    id: 'chan_linh_can',
    name: 'Chân Linh Căn',
    description: 'Tam hệ hoặc Tứ hệ cân bằng, là tiêu chuẩn để gia nhập các tông môn nhỏ.',
    rarity: 'Uncommon',
    statsBonus: { buffRate: 1.0, mana: 80, defense: 5 }
  },
  {
    id: 'song_linh_can',
    name: 'Song Linh Căn',
    description: 'Hai hệ tương sinh, tu luyện làm chơi ăn thật. Hạt giống tốt.',
    rarity: 'Rare',
    statsBonus: { buffRate: 1.3, mana: 150, strength: 10, agility: 5 }
  },

  // --- THƯỢNG PHẨM & CỰC PHẨM ---
  {
    id: 'thien_linh_can',
    name: 'Thiên Linh Căn',
    description: 'Độc hệ duy nhất (Kim/Mộc/Thủy/Hỏa/Thổ), được trời ưu ái, không gặp bình cảnh sơ kỳ.',
    rarity: 'Legendary',
    statsBonus: { buffRate: 1.8, mana: 400, luck: 5, strength: 30 }
  },
  {
    id: 'bien_di_linh_can',
    name: 'Biến Dị Linh Căn',
    description: 'Lôi, Băng, Phong. Sức chiến đấu vượt trội ngũ hành thường.',
    rarity: 'Legendary',
    statsBonus: { buffRate: 1.5, strength: 50, agility: 40, mana: 200 }
  },

  // --- TRUYỀN THUYẾT (NGHỊCH THIÊN) ---
  {
    id: 'am_duong_linh_can',
    name: 'Âm Dương Linh Căn',
    description: 'Nắm giữ sinh tử, đảo lộn càn khôn. Có thể tu luyện cả chính đạo và ma đạo.',
    rarity: 'Mythical',
    statsBonus: { buffRate: 2.2, mana: 800, strength: 60, defense: 60, luck: 10 }
  },
  {
    id: 'hon_don_linh_can',
    name: 'Hỗn Độn Linh Căn',
    description: 'Dung hợp vạn vật, trở về nguyên thủy. Thần cản sát thần, Phật cản sát Phật.',
    rarity: 'Mythical',
    statsBonus: { buffRate: 2.5, hp: 1000, mana: 1000, strength: 100, defense: 100, luck: 20 }
  }
];

// ==========================================
// 2. THỂ CHẤT (PHYSIQUES) - CÁI VỎ CHỨA ĐẠO
// Thể chất quyết định chiến lực (Strength/Defense/Agility/HP).
// ==========================================

export const PHYSIQUES: ITraitData[] = [
  // --- PHÀM NHÂN ---
  {
    id: 'pham_the',
    name: 'Phàm Thể',
    description: 'Cơ thể người trần mắt thịt, trăm năm rồi cũng về với cát bụi.',
    rarity: 'Common',
    statsBonus: { hp: 50, defense: 0 }
  },

  // --- LINH THỂ (Sơ Nhập) ---
  {
    id: 'linh_the',
    name: 'Linh Thể',
    description: 'Cơ thể sạch sẽ, ít tạp chất, dễ dàng cảm ứng thiên địa.',
    rarity: 'Uncommon',
    statsBonus: { hp: 200, mana: 50, agility: 5 }
  },
  {
    id: 'man_hoang_the',
    name: 'Man Hoang Thể',
    description: 'Dòng máu dã nhân, sức mạnh cơ bắp cuồn cuộn, da dày thịt béo.',
    rarity: 'Rare',
    statsBonus: { hp: 500, strength: 40, defense: 30, agility: -5 } // Chậm nhưng trâu
  },

  // --- TIÊN THỂ (Chiến Tướng) ---
  {
    id: 'duoc_linh_the',
    name: 'Dược Linh Thể',
    description: 'Bách độc bất xâm, cơ thể như một cây thuốc sống, hồi phục cực nhanh.',
    rarity: 'Rare',
    statsBonus: { hp: 800, defense: 20, buffRate: 0.1 } // Hồi máu/Buff tu luyện nhẹ
  },
  {
    id: 'kiem_linh_the',
    name: 'Kiếm Linh Thể',
    description: 'Sinh ra để dùng kiếm. Kiếm ý lăng lệ, sát phạt đệ nhất trong cùng cấp.',
    rarity: 'Legendary',
    statsBonus: { strength: 150, agility: 50, mana: 100, defense: -20 } // Glass Cannon (Công cao thủ thấp)
  },
  {
    id: 'ngu_loi_the',
    name: 'Ngũ Lôi Thể',
    description: 'Thân thể tôi luyện trong sấm sét, tốc độ như điện quang.',
    rarity: 'Legendary',
    statsBonus: { agility: 100, strength: 80, hp: 300 } // Tốc độ cực cao (Đi trước)
  },

  // --- THÁNH THỂ (Bá Chủ) ---
  {
    id: 'cuu_am_tuyet_mach',
    name: 'Cửu Âm Tuyệt Mạch',
    description: 'Trời sinh tuyệt mạch, sống không quá 20 nhưng nếu tu luyện được sẽ cực kỳ bá đạo.',
    rarity: 'Mythical',
    statsBonus: { mana: 2000, buffRate: 0.5, hp: -200, strength: 200 } // High Risk High Reward (Mana cực khủng)
  },
  {
    id: 'thuong_thien_ba_the',
    name: 'Thương Thiên Bá Thể',
    description: 'Kẻ thù truyền kiếp của Thánh Thể. Bá khí ngút trời, lấy sát chứng đạo.',
    rarity: 'Mythical',
    statsBonus: { strength: 300, hp: 1500, defense: 100, luck: -10 } // Sát thần (Luck thấp do hay bị trời phạt)
  },
  {
    id: 'hoang_co_thanh_the',
    name: 'Hoang Cổ Thánh Thể',
    description: 'Thể chất vô địch thái cổ, vạn pháp bất xâm, cận chiến vô đối.',
    rarity: 'Mythical',
    statsBonus: { hp: 3000, strength: 250, defense: 300, agility: -20, mana: -100 } // Siêu Tanker, tốn tài nguyên
  },
  {
    id: 'tien_thien_dao_the',
    name: 'Tiên Thiên Đạo Thể',
    description: 'Con cưng của thiên đạo. Mọi công pháp nhìn qua là hiểu, may mắn tột cùng.',
    rarity: 'Mythical',
    statsBonus: { buffRate: 3.0, luck: 50, mana: 1000, agility: 50, strength: 50, defense: 50 } // Toàn diện & May mắn
  }
];
