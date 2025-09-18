const mongoose = require("mongoose");

const URL = process.env.DB_URL;

const connectDb = async () => {
  try {
    await mongoose.connect(URL);
    console.log("Database Connect successfully!!");
  } catch (error) {
    console.error("Database not connected");
    process.exit(0);
  }
};

module.exports = connectDb;
