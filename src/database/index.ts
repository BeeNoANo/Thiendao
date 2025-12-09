import mongoose from 'mongoose';

export const connectDB = async (): Promise<void> => {
  try {
    const uri = process.env.MONGO_URI || '';
    if (!uri) throw new Error("Chưa thiết lập MONGO_URI trong .env");

    await mongoose.connect(uri);
    console.log("🟢 [Thiên Đạo] Đã kết nối với Linh Mạch (MongoDB)");
  } catch (error) {
    console.error("🔴 [Thiên Đạo] Kết nối thất bại:", error);
    process.exit(1);
  }
};
