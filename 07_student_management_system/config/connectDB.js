import mongoose from "mongoose";

async function connectDB() {
  try {
    const connect = await mongoose.connect(
      "mongodb://localhost:27017/std_manage",
    );

    console.log("DB connected - connectDB.js:9");

    return connect;
  } catch (error) {
    console.log(error);
  }
}
export default connectDB;
