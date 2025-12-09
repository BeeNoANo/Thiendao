export interface IMapData {
  id: string;
  name: string;
  minLevelId: string; // Yêu cầu cảnh giới tối thiểu (VD: '0_0' là Phàm nhân vào được)
  monsterStats: { // Chỉ số quái trung bình
    hp: number;
    damage: number;
  };
  drops: string[]; // List item ID có thể rớt
  expPerKill: number; // Tu vi nhận được
}

export const MAPS: IMapData[] = [
  {
    id: 'rung_co',
    name: 'Rừng Cỏ Ven Làng',
    minLevelId: '0_0', // Phàm nhân
    monsterStats: { hp: 50, damage: 5 },
    drops: ['thiet_kiem'],
    expPerKill: 10
  },
  {
    id: 'hang_dong',
    name: 'Hang Động Yêu Thú',
    minLevelId: '1_1', // Luyện khí
    monsterStats: { hp: 500, damage: 50 },
    drops: ['truc_co_dan'],
    expPerKill: 100
  }
];
