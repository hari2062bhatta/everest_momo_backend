import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const connection = async () => {
  try {
    await mongoose.connect(process.env.CONNECTION_URL, {
      serverSelectionTimeoutMS: 10000,
    });
   console.log("Database connected")
  } catch (err) {
    console.error("DB error:", err.name);
    console.error("Reason:", err.reason?.servers ?? err.reason ?? err.message);
  }
};

export default connection;