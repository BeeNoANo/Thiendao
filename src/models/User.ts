import mongoose, { Schema, Document } from 'mongoose';

// 1. Định nghĩa Interface (Types)
export interface IUser extends Document {
  discordId: string;
  username: string;
  race: 'Tiên' | 'Phàm' | 'Ma';
  stats: {
    hp: number;
    strength: number; // sucmanh
    agility: number;  // tocdo
    defense: number;  // giap
    luck: number;     // mayman
    mana: number;
  };
  attributes: {
    linhCan: string; // string_id
    theChat: string; // string_id
    tuVi: number;    // Điểm tu vi hiện tại
    capTuVi: string; // Tên cảnh giới (VD: Luyện Khí - Tầng 1)
  };
  skills: Map<string, number>; // skill_id -> level
  inventory: {
    maxSlots: number;
    items: Array<{
      itemId: string;
      quantity: number;
    }>;
  };
  status: Array<{
    eventId: string;
    startTime: Date;
    endTime: Date;
  }>;
  social: {
    daoPartnerId: string | null;
    sectId: string | null;
    sectRole: number; // 0: Tạp dịch -> 4: Tông chủ
    lastDualCultivation: Date | null;
    sectContribution: number;
  };
  isBusy: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// 2. Định nghĩa Schema Mongoose
const UserSchema: Schema = new Schema({
  discordId: { type: String, required: true, unique: true }, //
  username: { type: String, required: true },
  race: { type: String, enum: ['Tiên', 'Phàm', 'Ma'], default: 'Phàm' }, //
  stats: {
    hp: { type: Number, default: 100 },
    strength: { type: Number, default: 10 },
    agility: { type: Number, default: 10 },
    defense: { type: Number, default: 5 },
    luck: { type: Number, default: 1 },
    mana: { type: Number, default: 10 },
  },
  attributes: {
    linhCan: { type: String, default: 'unknown' },
    theChat: { type: String, default: 'unknown' },
    tuVi: { type: Number, default: 0 },
    capTuVi: { type: String, default: 'Phàm Nhân' },
  },
  skills: { type: Map, of: Number, default: {} },
  inventory: {
    maxSlots: { type: Number, default: 20 },
    items: [
      {
        itemId: { type: String },
        quantity: { type: Number, default: 1 },
      },
    ],
  },
  status: [
    {
      eventId: { type: String },
      startTime: { type: Date },
      endTime: { type: Date },
    },
  ],
  social: {
    daoPartnerId: { type: String, default: null },
    sectId: { type: String, default: null },
    sectRole: { type: Number, default: 0 },
    lastDualCultivation: { type: Date, default: null },
    sectContribution: { type: Number, default: 0 },
  },
  isBusy: { type: Boolean, default: false }, //
}, { timestamps: true });

export default mongoose.model<IUser>('User', UserSchema);
