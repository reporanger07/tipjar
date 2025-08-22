import mongoose from "mongoose";
const connectDB = async () => {
  if (mongoose.connection.readyState === 0) {
    try {
      await mongoose.connect("mongodb://127.0.0.1/tipjar", {
        useNewUrlParser: true,
      });
      console.log(`MongoDB connected: ${mongoose.connection.host}`);
    } catch (error) {
      console.error("MongoDB connection error:", error);
      process.exit(1); // Exit process with failure
    }
  }}

export default connectDB;