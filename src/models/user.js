const mongoose = require("mongoose");
const validator = require("validator");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
//8 data sanitization
const userSchema = mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    validate(value) {
      if (!validator.isEmail(value)) {
        throw new Error("Invalid Email Address" + value);
      }
    },
  },
  password: {
    type: String,
    required: true,
    validate(value) {
      if (!validator.isStrongPassword) {
        throw new Error("Weak Password!" + value);
      }
    },
  },
  age: { type: Number },
  gender: {
    type: String,
    // enum: {
    //   values: ["male", "female"],
    //   message: `${VALUE} is not a correct gender type`,
    // },
  },
  about: { type: String, default: "this is about section for user" },
  skills: { type: [String] },
  photoUrl: {
    type: String,
    default: "",
    validate(value) {
      if (!validator.isURL) {
        throw new Error("Invalid Photo URL" + value);
      }
    },
  },
});

// 12 compound index

userSchema.index({ firstName: 1, lastName: 1 });

// 10 mongoose schema methods

// 10 token creation method is offloaded to here 
userSchema.methods.getJWT = async function () {
  const user = this;

  const token = await jwt.sign({ _id: user.id }, process.env.JWT_SECRET_KEY);

  return token;
};

userSchema.methods.getValidPassword = async function (userPassword) {
  const user = this;

  const validPassword = await bcrypt.compare(userPassword, user.password);

  return validPassword;
};

// const UserModel = mongoose.model("User", userSchema);
// module.exports = UserModel;

module.exports = mongoose.model("User", userSchema);

//EP-8 VALIDATIONS ON SCHEMA

// Revise Note : API level Validations EP-8 45:00

// const userSchema = new mongoose.Schema({
//   firstName: {
//     type: String,
//     required: [true, "First name is required"],
//     trim: true,
//     minlength: [2, "First name must be at least 2 characters"],
//     maxlength: [50, "First name cannot exceed 50 characters"],
//   },

//   secondName: {
//     type: String,
//     trim: true,
//     minlength: [2, "Second name must be at least 2 characters"],
//     maxlength: [50, "Second name cannot exceed 50 characters"],
//   },

//   email: {
//     type: String,
//     required: [true, "Email is required"],
//     unique: true,
//     lowercase: true,
//     trim: true,
//     match: [
//       /^\S+@\S+\.\S+$/,
//       "Please enter a valid email address",
//     ],
//   },

//   password: {
//     type: String,
//     required: [true, "Password is required"],
//     minlength: [6, "Password must be at least 6 characters"],
//     maxlength: [100, "Password cannot exceed 100 characters"],
//   },

//   age: {
//     type: Number,
//     min: [18, "Age must be at least 18"],
//     max: [100, "Age cannot exceed 100"],
//   },

//   gender: {
//     type: String,
//     enum: {
//       values: ["male", "female", "other"],
//       message: "{VALUE} is not a valid gender",
//     },
//   },

//   about: {
//     type: String,
//     default: "This is the about section for the user",
//     trim: true,
//     maxlength: [500, "About cannot exceed 500 characters"],
//   },

//   skills: {
//     type: [String],
//     validate: {
//       validator: function (skills) {
//         return skills.length <= 10;
//       },
//       message: "A user can have a maximum of 10 skills",
//     },
//   },
// });
