import mongoose from "mongoose";
import envConfig from "./environment.js";

const connectDB = async () => {
  try {
    await mongoose.connect(envConfig.mongoUrl);
    console.log("Successfully connected to the database");
  } catch (error) {
    console.error("Failed to connect to the database:", error.message);
    process.exit(1);
  }
};

export default connectDB;
