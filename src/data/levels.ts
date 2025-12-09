// src/data/realms.ts

export interface ILevelData {
  id: string;
  name: string;
  reqTuVi: number;          // Tu vi cần để chạm ngưỡng (XP)
  breakthroughRate: number; // Tỉ lệ đột phá (0.0 -> 1.0)
  failPenalty: number;      // Thất bại trừ bao nhiêu % Tu vi hiện tại
  requiredItems?: Array<{
    itemId: string;
    quantity: number;
  }>;
  statsBonus: {
    hp?: number;
    mana?: number;
    strength?: number;
    defense?: number;
    agility?: number;
    buffRate?: number;  // Tốc độ tu luyện tăng theo cảnh giới
  };
}

export const REALMS: ILevelData[] = [
  // =================================================================
  // 1. LUYỆN KHÍ KỲ (QI REFINING) - 10 TẦNG
  // Giai đoạn nhập môn, dẫn khí nhập thể. Tăng chỉ số cơ bản.
  // =================================================================
  {
    id: 'luyen_khi_1',
    name: 'Luyện Khí - Tầng 1',
    reqTuVi: 100,
    breakthroughRate: 1.0, // 100%
    failPenalty: 0,
    statsBonus: { hp: 10, mana: 10, strength: 2, defense: 1, agility: 1, buffRate: 1.0 }
  },
  {
    id: 'luyen_khi_2',
    name: 'Luyện Khí - Tầng 2',
    reqTuVi: 300,
    breakthroughRate: 1.0,
    failPenalty: 0,
    statsBonus: { hp: 20, mana: 20, strength: 4, defense: 2, agility: 2, buffRate: 1.05 }
  },
  {
    id: 'luyen_khi_3',
    name: 'Luyện Khí - Tầng 3',
    reqTuVi: 600,
    breakthroughRate: 0.95,
    failPenalty: 0.05,
    statsBonus: { hp: 35, mana: 35, strength: 7, defense: 3, agility: 3, buffRate: 1.1 }
  },
  {
    id: 'luyen_khi_4',
    name: 'Luyện Khí - Tầng 4',
    reqTuVi: 1000,
    breakthroughRate: 0.9,
    failPenalty: 0.1,
    statsBonus: { hp: 50, mana: 50, strength: 10, defense: 5, agility: 5, buffRate: 1.15 }
  },
  {
    id: 'luyen_khi_5',
    name: 'Luyện Khí - Tầng 5',
    reqTuVi: 1500,
    breakthroughRate: 0.9,
    failPenalty: 0.1,
    statsBonus: { hp: 70, mana: 70, strength: 15, defense: 7, agility: 7, buffRate: 1.2 }
  },
  {
    id: 'luyen_khi_6',
    name: 'Luyện Khí - Tầng 6',
    reqTuVi: 2200,
    breakthroughRate: 0.85,
    failPenalty: 0.15,
    statsBonus: { hp: 90, mana: 90, strength: 20, defense: 10, agility: 10, buffRate: 1.25 }
  },
  {
    id: 'luyen_khi_7',
    name: 'Luyện Khí - Tầng 7',
    reqTuVi: 3000,
    breakthroughRate: 0.85,
    failPenalty: 0.15,
    statsBonus: { hp: 120, mana: 120, strength: 25, defense: 12, agility: 12, buffRate: 1.3 }
  },
  {
    id: 'luyen_khi_8',
    name: 'Luyện Khí - Tầng 8',
    reqTuVi: 4000,
    breakthroughRate: 0.8,
    failPenalty: 0.2,
    statsBonus: { hp: 150, mana: 150, strength: 30, defense: 15, agility: 15, buffRate: 1.35 }
  },
  {
    id: 'luyen_khi_9',
    name: 'Luyện Khí - Tầng 9',
    reqTuVi: 5500,
    breakthroughRate: 0.8,
    failPenalty: 0.2,
    statsBonus: { hp: 180, mana: 180, strength: 35, defense: 18, agility: 18, buffRate: 1.4 }
  },
  {
    id: 'luyen_khi_10',
    name: 'Luyện Khí - Viên Mãn',
    reqTuVi: 7500,
    breakthroughRate: 0.7,
    failPenalty: 0.3, // Thất bại mất 30% tu vi tích cóp
    statsBonus: { hp: 250, mana: 250, strength: 45, defense: 25, agility: 25, buffRate: 1.5 }
  },

  // =================================================================
  // 2. TRÚC CƠ KỲ (FOUNDATION BUILDING) - 4 CẤP
  // Xây dựng đạo cơ. Bắt đầu cần đan dược để đột phá đại cảnh giới.
  // =================================================================
  {
    id: 'truc_co_so',
    name: 'Trúc Cơ - Sơ Kỳ',
    reqTuVi: 15000,
    breakthroughRate: 0.6, // Tỉ lệ thấp nếu không có vật phẩm hỗ trợ (game logic sẽ +% nếu dùng item)
    failPenalty: 0.5,
    requiredItems: [{ itemId: 'item_truc_co_dan', quantity: 1 }],
    statsBonus: { hp: 1000, mana: 500, strength: 100, defense: 50, agility: 40, buffRate: 2.0 }
  },
  {
    id: 'truc_co_trung',
    name: 'Trúc Cơ - Trung Kỳ',
    reqTuVi: 30000,
    breakthroughRate: 0.7, // Tiểu cảnh giới dễ lên hơn đại cảnh giới
    failPenalty: 0.3,
    statsBonus: { hp: 1500, mana: 750, strength: 150, defense: 75, agility: 60, buffRate: 2.2 }
  },
  {
    id: 'truc_co_hau',
    name: 'Trúc Cơ - Hậu Kỳ',
    reqTuVi: 50000,
    breakthroughRate: 0.65,
    failPenalty: 0.3,
    statsBonus: { hp: 2000, mana: 1000, strength: 200, defense: 100, agility: 80, buffRate: 2.4 }
  },
  {
    id: 'truc_co_vien_man',
    name: 'Trúc Cơ - Viên Mãn',
    reqTuVi: 80000,
    breakthroughRate: 0.6,
    failPenalty: 0.3,
    statsBonus: { hp: 2800, mana: 1400, strength: 280, defense: 140, agility: 100, buffRate: 2.6 }
  },

  // =================================================================
  // 3. KIM ĐAN KỲ (GOLDEN CORE)
  // "Một viên kim đan nuốt vào bụng, mệnh ta do ta không do trời."
  // =================================================================
  {
    id: 'kim_dan_so',
    name: 'Kim Đan - Sơ Kỳ',
    reqTuVi: 200000,
    breakthroughRate: 0.4, // Rất khó
    failPenalty: 0.5, // Thất bại tụt dốc thê thảm
    requiredItems: [{ itemId: 'item_ket_kim_dan', quantity: 1 }, { itemId: 'item_ho_tam_kinh', quantity: 1 }],
    statsBonus: { hp: 10000, mana: 5000, strength: 1000, defense: 500, agility: 300, buffRate: 4.0 }
  },
  {
    id: 'kim_dan_trung',
    name: 'Kim Đan - Trung Kỳ',
    reqTuVi: 400000,
    breakthroughRate: 0.6,
    failPenalty: 0.3,
    statsBonus: { hp: 15000, mana: 7500, strength: 1500, defense: 750, agility: 450, buffRate: 4.5 }
  },
  {
    id: 'kim_dan_hau',
    name: 'Kim Đan - Hậu Kỳ',
    reqTuVi: 700000,
    breakthroughRate: 0.55,
    failPenalty: 0.3,
    statsBonus: { hp: 20000, mana: 10000, strength: 2000, defense: 1000, agility: 600, buffRate: 5.0 }
  },
  {
    id: 'kim_dan_vien_man',
    name: 'Kim Đan - Viên Mãn',
    reqTuVi: 1000000,
    breakthroughRate: 0.5,
    failPenalty: 0.4,
    statsBonus: { hp: 28000, mana: 14000, strength: 2800, defense: 1400, agility: 800, buffRate: 5.5 }
  },

  // =================================================================
  // 4. NGUYÊN ANH KỲ (NASCENT SOUL)
  // Phá đan thành anh, linh hồn bất diệt, có thể đoạt xá.
  // =================================================================
  {
    id: 'nguyen_anh_so',
    name: 'Nguyên Anh - Sơ Kỳ',
    reqTuVi: 3000000,
    breakthroughRate: 0.25, // Cực khó
    failPenalty: 0.6,
    requiredItems: [{ itemId: 'item_nguyen_anh_dan', quantity: 1 }, { itemId: 'item_tu_la_thao', quantity: 5 }],
    statsBonus: { hp: 100000, mana: 50000, strength: 10000, defense: 5000, agility: 2000, buffRate: 10.0 }
  },
  {
    id: 'nguyen_anh_trung',
    name: 'Nguyên Anh - Trung Kỳ',
    reqTuVi: 5500000,
    breakthroughRate: 0.5,
    failPenalty: 0.3,
    statsBonus: { hp: 150000, mana: 75000, strength: 15000, defense: 7500, agility: 3000, buffRate: 11.0 }
  },
  {
    id: 'nguyen_anh_hau',
    name: 'Nguyên Anh - Hậu Kỳ',
    reqTuVi: 8000000,
    breakthroughRate: 0.45,
    failPenalty: 0.3,
    statsBonus: { hp: 200000, mana: 100000, strength: 20000, defense: 10000, agility: 4000, buffRate: 12.0 }
  },
  {
    id: 'nguyen_anh_vien_man',
    name: 'Nguyên Anh - Viên Mãn',
    reqTuVi: 12000000,
    breakthroughRate: 0.4,
    failPenalty: 0.4,
    statsBonus: { hp: 300000, mana: 150000, strength: 30000, defense: 15000, agility: 6000, buffRate: 13.0 }
  },

  // =================================================================
  // 5. HÓA THẦN KỲ (SOUL FORMATION)
  // Nguyên thần xuất khiếu, cảm ngộ thiên địa quy tắc.
  // =================================================================
  {
    id: 'hoa_than_so',
    name: 'Hóa Thần - Sơ Kỳ',
    reqTuVi: 50000000,
    breakthroughRate: 0.15, // Cửu tử nhất sinh
    failPenalty: 0.7,
    requiredItems: [{ itemId: 'item_hoa_than_thao', quantity: 1 }],
    statsBonus: { hp: 1000000, mana: 500000, strength: 100000, defense: 50000, agility: 20000, buffRate: 20.0 }
  },
  {
    id: 'hoa_than_trung',
    name: 'Hóa Thần - Trung Kỳ',
    reqTuVi: 80000000,
    breakthroughRate: 0.4,
    failPenalty: 0.3,
    statsBonus: { hp: 1500000, mana: 750000, strength: 150000, defense: 75000, agility: 30000, buffRate: 22.0 }
  },
  {
    id: 'hoa_than_hau',
    name: 'Hóa Thần - Hậu Kỳ',
    reqTuVi: 120000000,
    breakthroughRate: 0.35,
    failPenalty: 0.3,
    statsBonus: { hp: 2000000, mana: 1000000, strength: 200000, defense: 100000, agility: 40000, buffRate: 24.0 }
  },
  {
    id: 'hoa_than_vien_man',
    name: 'Hóa Thần - Viên Mãn',
    reqTuVi: 180000000,
    breakthroughRate: 0.3,
    failPenalty: 0.4,
    statsBonus: { hp: 3000000, mana: 1500000, strength: 300000, defense: 150000, agility: 60000, buffRate: 26.0 }
  },

  // =================================================================
  // 6. LUYỆN HƯ KỲ (VOID TRAINING)
  // Phản hư quy chân, dung nhập hư không.
  // =================================================================
  {
    id: 'luyen_hu_so',
    name: 'Luyện Hư - Sơ Kỳ',
    reqTuVi: 500000000,
    breakthroughRate: 0.1,
    failPenalty: 0.8,
    requiredItems: [{ itemId: 'item_hu_khong_thach', quantity: 10 }],
    statsBonus: { hp: 10000000, mana: 5000000, strength: 1000000, defense: 500000, agility: 200000, buffRate: 50.0 }
  },
  {
    id: 'luyen_hu_vien_man',
    name: 'Luyện Hư - Viên Mãn',
    reqTuVi: 1000000000,
    breakthroughRate: 0.2,
    failPenalty: 0.5,
    statsBonus: { hp: 20000000, mana: 10000000, strength: 2000000, defense: 1000000, agility: 500000, buffRate: 60.0 }
  },

  // =================================================================
  // 7. HỢP THỂ KỲ (INTEGRATION)
  // Nhục thân và Nguyên anh hợp nhất.
  // =================================================================
  {
    id: 'hop_the_so',
    name: 'Hợp Thể - Sơ Kỳ',
    reqTuVi: 5000000000,
    breakthroughRate: 0.05,
    failPenalty: 0.9,
    requiredItems: [{ itemId: 'item_am_duong_ngoc', quantity: 5 }],
    statsBonus: { hp: 100000000, mana: 50000000, strength: 10000000, defense: 5000000, agility: 2000000, buffRate: 100.0 }
  },
  {
    id: 'hop_the_vien_man',
    name: 'Hợp Thể - Viên Mãn',
    reqTuVi: 10000000000,
    breakthroughRate: 0.1,
    failPenalty: 0.6,
    statsBonus: { hp: 200000000, mana: 100000000, strength: 20000000, defense: 10000000, agility: 5000000, buffRate: 120.0 }
  },

  // =================================================================
  // 8. ĐẠI THỪA KỲ (MAHAYANA)
  // Đứng đầu nhân giới, chuẩn bị phi thăng.
  // =================================================================
  {
    id: 'dai_thua_canh',
    name: 'Đại Thừa Cảnh',
    reqTuVi: 50000000000,
    breakthroughRate: 0.02,
    failPenalty: 0.95, // Thất bại gần như phế
    requiredItems: [{ itemId: 'item_tien_tinh', quantity: 100 }],
    statsBonus: { hp: 1000000000, mana: 500000000, strength: 100000000, defense: 50000000, agility: 20000000, buffRate: 200.0 }
  },

  // =================================================================
  // 9. ĐỘ KIẾP KỲ (TRIBULATION)
  // Chịu đựng lôi kiếp để thành Tiên.
  // =================================================================
  {
    id: 'do_kiep_canh',
    name: 'Độ Kiếp Cảnh',
    reqTuVi: 100000000000,
    breakthroughRate: 0.01, // 1%
    failPenalty: 1.0, // Thất bại là hồn phi phách tán (Reset level)
    requiredItems: [{ itemId: 'item_ti_loi_chau', quantity: 1 }], // Bảo vật chống sét
    statsBonus: { hp: 9999999999, mana: 9999999999, strength: 999999999, defense: 999999999, agility: 99999999, buffRate: 500.0 }
  }
];
