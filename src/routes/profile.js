const express = require("express");
const { userAuth } = require("../utils/userAuth");
const profileRouter = express.Router();
const {validateProfileEdit} = require("../utils/validation");

profileRouter.get("/profile/view", userAuth, async (req, res, next) => {
  try {
    const user = req.user;
    res.send(user);
  } catch (error) {
    res.status(400).send("Error:"+error)
  }
});

profileRouter.patch("/profile/edit", userAuth, async (req, res, next) => {
  try {
    if (!validateProfileEdit(req)) {
      throw new Error("Edit is not allowed for this fields!");
    }

    const loggedInUser = req.user
    console.log(loggedInUser)

    Object.keys(req.body).forEach((key)=>(loggedInUser[key] = req.body[key]))
 
     console.log(loggedInUser)

     await loggedInUser.save()

    res.send("Profile Editted Succesfully!");
  } catch (error) {
  console.error(error);
  res.status(500).send(error.message);
}
});



module.exports = profileRouter;
