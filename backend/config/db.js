const mongoose = require("mongoose");
const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/user-management");
    console.log("MongoDb Connected");
  } catch (error) {
    console.log(error);
  }
};

module.exports = connectDB;
