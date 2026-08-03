// 12 Logical DB Query & Compound Indexes

// connectionRequest.js 

const connectDB = require("./config/database");
const User = require("./models/user");
const express = require("express");
const app = express();
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const { validateSignUpData } = require("./utils/validation");

app.use(express.json());
app.use(cookieParser());

// 11 using express,router instead of  app.get and grouping the api , and exporting it.
const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/request");

app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);

connectDB()
  .then(() => {
    app.listen("8888", () => {
      console.log("Port : 8888 is listening!");
    });
  })
  .catch(() => {
    console.log("Could not connect to database");
  });
 