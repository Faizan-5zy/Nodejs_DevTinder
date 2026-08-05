// DEVTINDER

const connectDB = require("./config/database");
const User = require("./models/user");
const express = require("express");
const app = express();
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const { validateSignUpData } = require("./utils/validation");
const cors = require("cors");
require("dotenv").config()

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());

// 11 using express,router instead of  app.get and grouping the api , and exporting it.
const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/request");
const userRouter = require("./routes/user");

app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);
app.use("/", userRouter);

connectDB()
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(`Port : ${process.env.PORT} is listening!`);
    });
  })
  .catch(() => {
    console.log("Could not connect to database");
  });
