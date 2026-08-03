// 12  Logical DB Query & Compound Indexes

// If an interviewer asks, "What is enum in Mongoose?", you can answer:
// "enum is a Mongoose validation option that restricts a field to a predefined list of allowed values. If a value outside that list is provided, Mongoose throws a validation error and prevents the document from being saved."


// 13: reference to user collection 
const mongoose = require("mongoose");

const connectionRequestSchema = mongoose.Schema(
  {
    fromUserId: { type: mongoose.Schema.Types.ObjectId, ref:"User" , required: true },
    toUserId: { type: mongoose.Schema.Types.ObjectId, required: true },
    status: {
      type: String,
      required: true,
      enum: {
        values: ["ignored", "accepted", "interested", "rejected"],
        message: `It is not a correct status type!`,
        // message: `${VALUE} is not a correct status type!`,
      },
    },
  },
  {
    timestamps: true,
  },
);

//12 compound index helps to optimise search in db 
// why do we need indexesin DB? advantages and disadvantages of indexes in DB 
// eg :as data grows these will be fast with help of index ConnectionRequest.findOne({fromUserId:'12312jb3jhyg3123123dxas77'})
connectionRequestSchema.index({fromUserId:1,toUserId:1})

const ConnectionRequest = new mongoose.model(
  "ConnectionRequest",
  connectionRequestSchema,
);

module.exports = ConnectionRequest;
