const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://namasteDev:Q62XhpUx1v6Kt1Qy@namastenode.pwpocr4.mongodb.net/devTinder",
  );
};

module.exports = connectDB;

// Revision
// const mongoose = require('mongoose')

// const connectDB= async()=>{
//  await mongoose.connect('connectionString')
// }

// module.exports = connectDB
