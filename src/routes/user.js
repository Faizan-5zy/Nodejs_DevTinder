// 13  ref, Populate & Thought process of writing APIs

// 14 Building Feed API & Pagination

const express = require("express");
const userRouter = express.Router();
const User = require("../models/user");
const { userAuth } = require("../utils/userAuth");
const ConnectionRequest = require("../models/connectionRequest");

const USER_SAFE_DATA = "firstName lastName age gender skills";
// get all the pending connection request for the loggedin user
userRouter.get("/user/requests/received", userAuth, async (req, res, next) => {
  try {
    const loggedInUser = req.user;
    const userExists = await User.findById(loggedInUser._id);
    if (!userExists) {
      return res.status(404).send("Invalid User!");
    }

    const connectionRequests = await ConnectionRequest.find({
      toUserId: loggedInUser._id,
      status: "interested",
    }).populate("fromUserId", "firstName lastName age gender skills");
    // }).populate("fromUserId",["firstName","lastName"])

    res.json({
      message: "Data fetched Succesfully!",
      data: connectionRequests,
    });
  } catch (error) {
    res.status(400).json({ message: "Error: " + error });
  }
});

userRouter.get("/user/connections", userAuth, async (req, res, next) => {
  try {
    const loggedInUser = req.user;
    const connectionRequests = await ConnectionRequest.find({
      $or: [
        { toUserId: loggedInUser._id, status: "accepted" },
        { fromUserId: loggedInUser._id, status: "accepted" },
      ],
    }).populate("fromUserId", USER_SAFE_DATA);
    // }).populate("fromUserId",["firstName","lastName"])

    const data = connectionRequests.map((req) => req.fromUserId);

    res.json({
      message: "Data fetched Succesfully!",
      data,
    });
  } catch (error) {
    res.status(400).send("Error " + error);
  }
});

// 14  Building Feed API
// userRouter.get("/user/feed", userAuth, async (req, res, next) => {
//   try {
//     const loggedInUser = req.user;

//     const connectionRequests = await ConnectionRequest.find({
//       $or: [{ toUserId: loggedInUser._id }, { fromUserId: loggedInUser._id }],
//     }).select("fromUserId toUserId");

//     // res.json({ message: "User Connections", connectionRequests });

//     const hideUsersFromFeed = new Set();

//     connectionRequests.forEach((req) => {
//       hideUsersFromFeed.add(req.fromUserId.toString());
//       hideUsersFromFeed.add(req.toUserId.toString());
//     });

//     // console.log("hideUsersFromFeed:",hideUsersFromFeed)

//     const users = await User.find({
//       $and: [
//         { _id: { $nin: Array.from.hideUsersFromFeed } },
//         { _id: { $ne: loggedInUser } },
//       ],
//     }).select(USER_SAFE_DATA);

//     res.send(users);
//   } catch (error) {
//     res.status(400).send("Error " + error);
//   }
// });

// 14  Pagination

// /feed?Page=1&limit=10 => 1-10 => .skip(0) & .limit(10)
// /feed?Page=11&limit=10 => 11-20 => .skip(10) & .limit(10)
// /feed?Page=21&limit=10 => 21-30 => .skip(2 0) & .limit(10)

// skip=(page-1)*limit
// (4-1)*10 =30

userRouter.get(
  "/user/feed",
  userAuth,
  async (req, res, next) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const skip = (page-1)*limit

      const loggedInUser = req.user;

      const connectionRequests = await ConnectionRequest.find({
        $or: [{ toUserId: loggedInUser._id }, { fromUserId: loggedInUser._id }],
      }).select("fromUserId toUserId");

      // res.json({ message: "User Connections", connectionRequests });

      const hideUsersFromFeed = new Set();

      connectionRequests.forEach((req) => {
        hideUsersFromFeed.add(req.fromUserId.toString());
        hideUsersFromFeed.add(req.toUserId.toString());
      });

      // console.log("hideUsersFromFeed:",hideUsersFromFeed)

      const users = await User.find({
        $and: [
          { _id: { $nin: Array.from.hideUsersFromFeed } },
          { _id: { $ne: loggedInUser } },
        ],
      }).select(USER_SAFE_DATA).skip(skip).limit(limit)

      res.send(users);
    } catch (error) {
      res.status(400).send("Error " + error);
    }
  },
);

module.exports = userRouter;
