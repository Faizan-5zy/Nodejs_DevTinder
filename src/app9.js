// 9 Encrypting Passwords , validate signup data

const connectDB = require("./config/database");
const User = require("./models/user");
const express = require("express");
const app = express();
const { validateSignUpData } = require("./utils/validation");
const bcrypt = require("bcrypt");

app.use(express.json());

app.post("/signup", async (req, res, next) => {
  try {
    // Validation
    validateSignUpData(req);
    // Encrypting Password
    const { firstName, lastName, email, password } = req.body;

    const passwordHash = await bcrypt.hash(password, 10);

    // Create instance of user model and save to database
    // const user = new User(req.body);
    const user = new User({
      firstName,
      lastName,
      email,
      password: passwordHash,
    });

    await user.save();
    res.send("User Saved Successfully!");
  } catch (error) {
    res.status(404).send("Error: User Saving Failed!" + error);
  }
});

app.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    // check if user email is present in DB

    const user = await User.findOne({ email: email });
    if (!user) {
      throw new Error("User email dont exist in DB!");
    }

    // check if password is correct by comparing it with DB hash password

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (isPasswordValid) {
      res.send("Login Successful");
    } else {
      throw new Error("Wrong password!");
    }
  } catch (error) {
    res.status(404).send("Error while logging in" + error);
  }
});



connectDB()
  .then(() => {
    app.listen("8888", () => {
      console.log("Port : 8888 is listening!");
    });
  })
  .catch(() => {
    console.log("Could not connect to database");
  });
