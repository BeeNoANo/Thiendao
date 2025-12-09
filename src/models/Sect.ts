import mongoose, { Schema, Document } from 'mongoose';

export interface ISect extends Document {
  sectId: string; // unique string_id
  name: string;
  description: string;
  masterId: string; // ID Tông chủ (Discord ID)
  serverId: string; // ID Server đặt trụ sở
  bank: number;     // Ngân khố
  totalTuVi: number;
  level: number;
  buffs: {
    expMultiplier: number;
  };
  settings: {
    isPrivate: boolean;
    minCultivation: string;
  };
  members: Array<{
    userId: string;
    role: number;
    joinDate: Date;
  }>;
  stats: {
    hp: number;
    maxHp: number;
  };
  war: {
    status: 'None' | 'Pending' | 'Active';
    targetSectId: string | null;
    betAmount: number;
    startTime: Date | null;
    endTime: Date | null;
    warChannelId: string | null;
  };
  pendingRequests: string[]; // List user_id
}

const SectSchema: Schema = new Schema({
  sectId: { type: String, required: true, unique: true }, //
  name: { type: String, required: true, unique: true },
  description: { type: String, default: 'Một tông môn mới nổi.' },
  masterId: { type: String, required: true },
  serverId: { type: String, required: true },
  bank: { type: Number, default: 0 },
  totalTuVi: { type: Number, default: 0 },
  level: { type: Number, default: 1, max: 5 }, //
  buffs: {
    expMultiplier: { type: Number, default: 1.0 },
  },
  settings: {
    isPrivate: { type: Boolean, default: false },
    minCultivation: { type: String, default: 'Phàm Nhân' },
  },
  members: [
    {
      userId: { type: String },
      role: { type: Number },
      joinDate: { type: Date, default: Date.now },
    },
  ],
  stats: {
    hp: { type: Number, default: 1000000 },
    maxHp: { type: Number, default: 1000000 }, // Base HP cho Sect
  },
  war: {
    status: { type: String, enum: ['None', 'Pending', 'Active'], default: 'None' },
    targetSectId: { type: String, default: null },
    betAmount: { type: Number, default: 0 },
    startTime: { type: Date, default: null },
    endTime: { type: Date, default: null },
    warChannelId: { type: String, default: null },
  },
  pendingRequests: [{ type: String }],
}, { timestamps: true });

export default mongoose.model<ISect>('Sect', SectSchema);
