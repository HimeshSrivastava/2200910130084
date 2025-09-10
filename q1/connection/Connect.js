import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();


const Connect = async () => {
  try {
  
    await mongoose.connect(process.env.MONGO_URL, {
      serverSelectionTimeoutMS: 5000 
    });
    console.log("Successfully connected to MongoDB Atlas");
  } catch (error) {

    console.error("Error connecting to MongoDB:", error.message);

  }
};

export default Connect;
