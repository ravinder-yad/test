const mongoose = require("mongoose");

const MongoDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/");
    console.log("MongoDB Successfully");
  } catch (error) {
    console.log(error);
  }
};

module.exports = MongoDB;
