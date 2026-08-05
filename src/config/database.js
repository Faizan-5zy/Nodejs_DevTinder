const mongoose = require("mongoose");

const connectDB = async () => {
  // console.log("DB_CONNECTION_SECRET", process.env.DB_CONNECTION_SECRET);
  await mongoose.connect(process.env.DB_CONNECTION_SECRET);
};

module.exports = connectDB;

// Revision
// const mongoose = require('mongoose')

// const connectDB= async()=>{
//  await mongoose.connect('connectionString')
// }

// module.exports = connectDB
