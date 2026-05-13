import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://aryanmathur540_db_user:HMw0lTek2MaNFkXW@cluster0.ufqvtxk.mongodb.net/food-del",
    )
    .then(() => console.log("DB Connected"));
};
