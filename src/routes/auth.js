const express = require("express");
const authRouter = express.Router();
const bcrypt = require("bcrypt");
const { validateSignUpData } = require("../utils/validation");
const { userAuth } = require("../utils/userAuth");
const User = require("../models/user");

authRouter.post("/signup", async (req, res, next) => {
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

authRouter.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    // check if user email is present in DB

    const user = await User.findOne({ email: email });
    if (!user) {
      throw new Error("User email dont exist in DB!");
    }

    // check if password is correct by comparing it with DB hash password

    //   token creation is offloaded to mongoose schema method in user.js (best practice)
    // const isPasswordValid = await bcrypt.compare(password, user.password);
    const isPasswordValid = await user.getValidPassword(password);
    if (isPasswordValid) {
      // create JWT Token
      // in cookie 'expires'
      // in token 'expiresIn'

      //   token creation is offloaded to mongoose schema method in user.js (best practice)
      //   const token = await jwt.sign({ _id: user._id }, "DEV@Tinder$790" , {expiresIn:'1h'});
      //   const token = await jwt.sign({ _id: user._id }, "DEV@Tinder$790");
      const token = await user.getJWT();
      // console.log("jwt token:", token);

      // setting up cookie
      //   add the token to the cookie and send the response back
      res.cookie("token", token);

      //   send the response back to user
      // res.send(Login Succesful!);
      // res.send(user);
      res.json({ message: "Login Succesful!", user });
    } else {
      throw new Error("Wrong password!");
    }
  } catch (error) {
    res.status(404).send("Error while logging in" + error);
  }
});

// 11 logout method

authRouter.post("/logout", async (req, res) => {
  // res.cookie("token", null, { expires: new Date(Date.now()) });
  res.clearCookie("token")
  res.send("Logout successful!");
});

// hw: password change api

module.exports = authRouter;
