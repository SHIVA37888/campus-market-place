import mongoose from "mongoose";
import dotenv from "dotenv";

// Ensure environment variables are loaded
dotenv.config();

const connectDB = async () => {
    try {
      // The options object MUST be inside the connect() parenthesis
      const conn = await mongoose.connect(process.env.MONGO_URI, {
        tlsAllowInvalidCertificates: true,
        autoSelectFamily: false
      });
      
      console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
      console.error(`Error: ${error.message}`);
      process.exit(1);
    }
  };
export default connectDB;