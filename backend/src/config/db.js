import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log("MongoDB try to connect ...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected ..");
  } catch (error) {
    console.error("DB Error", error);
    process.exit(1);
  }
};

export default connectDB;
