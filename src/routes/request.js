// 12 Logical DB Query & Compound Indexes

const express = require("express");
const requestRouter = express.Router();
const { userAuth } = require("../utils/userAuth");
const ConnectionRequest = require("../models/connectionRequest");
const User = require("../models/user");

// requestRouter.post("/connectionRequest", userAuth, (req, res, next) => {
//   console.log("Sending a connection!");
//   const user = req.user;
//   res.send(user.firstName + " has sent Connection Request");
// });

requestRouter.post(
  "/request/send/:status/:toUserId",
  userAuth,
  async (req, res, next) => {
    try {
      const fromUserId = req.user._id;
      const toUserId = req.params.toUserId;
      const status = req.params.status;

      const allowedTypes = ["interested", "ignored"];
      // only allow status types
      if (!allowedTypes.includes(status)) {
        return res.status(404).send("Connection status not allowed!");
      }

      // check for existing user to send connection request
      const userExists = await User.findById(toUserId);
      if (!userExists) {
        return res.status(404).send("Connection To User dont exist!");
      }

      // check existing request , restrict the request from other side
      //  "The query uses MongoDB's $or , $and operator to check whether a connection request already exists between two users in either direction. It first looks for a request from the current user to the other user, and then checks for a request in the opposite direction. This prevents duplicate or crossed connection requests between the same pair of users."
      const connectionRequestExists = await ConnectionRequest.findOne({
        $or: [
          { fromUserId, toUserId },
          { fromUserId: toUserId, toUserId: fromUserId },
        ],
      });
      if (connectionRequestExists) {
        return res.status(404).send("Connection Request Exists!");
      }

      // restrict the request for self
      const selfConnectionRequest = await ConnectionRequest.findOne({
        fromUserId: fromUserId,
      });
      if (selfConnectionRequest) {
        return res.status(404).send("Cannot send connection to yourself!");
      }

      const connectionRequest = new ConnectionRequest({
        fromUserId,
        toUserId,
        status,
      });

      const data = await connectionRequest.save();

      res.json({
        message: "Connection request sent succesfully!",
        data,
      });
    } catch (error) {
      res.status(404).send("Error when sending request!" + error);
    }
  },
);

requestRouter.post(
  "/request/review/:status/:requestId",
  userAuth,
  async (req, res, next) => {
    try {
      const loggedInUser = req.user;
      const { status, requestId } = req.params;

      const allowedStatus = ["rejected", "accepted"];

      if (!allowedStatus.includes(status)) {
        return res.status(400).json({ message: "Invalid Status!" });
      }

      const connectionRequest = await ConnectionRequest.findOne({
        _id: requestId,
        toUserId: loggedInUser._id,
        status: "interested",
      });

      if (!connectionRequest) {
        return res 
          .status(404)
          .json({ message: "Connection request doesn't exist!" });
      }

      connectionRequest.status = status;

      const data = await connectionRequest.save();

      res.json({ message: "Connection request " + status, data });
    } catch (error) {
      res.status(404).send("Error" + error);
    }
  },
);

module.exports = requestRouter;
