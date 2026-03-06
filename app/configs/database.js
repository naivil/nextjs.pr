import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/mongo_crud_db";

let isConnected = false;

const database = async () => {
  if (isConnected) {
    return;
  }

  try {
    const connection = await mongoose.connect(MONGODB_URI);
    isConnected = connection.connections[0].readyState === 1;
  } catch (error) {
    console.log(error.message);
    throw error;
  }
};

export default database;
