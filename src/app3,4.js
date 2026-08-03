// 3 Database, Schema & Models , Mongoose
// 4 Diving into APIs

// const connectDB = require("./config/database");
// const User = require("./models/user");
// const express = require("express");
// const app = express();

// app.use(express.json())

// app.post("/signup", async (req, res, next) => {
//     console.log(req.body)
//   // const userObj ={
//   //     firstName : 'Ismail',
//   //     secondName : 'Faizan',
//   //     email:'fazi@gmail.com',
//   //     age:26,
//   //     gender:'male',
//   //     password:'123456'
//   // }

// //   const user = new User({
// //     firstName: "Ismail",
// //     secondName: "Faizan",
// //     email: "fazi@gmail.com",
// //     age: 26,
// //     gender: "male",
// //     password: "123456",
// //   });

// //   const user = new User({
// //     firstName: "Cristiano",
// //     secondName: "Ronaldo",
// //     email: "cr7@gmail.com",
// //     age: 41,
// //     gender: "male",
// //     password: "172737475767",
// //   });

// const user = new User(req.body);

//   await user
//     .save()
//     .then(res.send("User Created Succesfull!"))
//     .catch((err) => {
//       res.status(400).send(err);
//     });
// });

// connectDB()
//   .then(() => {
//     console.log("Connection Established Succesfully!!");
//     app.listen("8888", () => {
//       console.log("Port:8888 is listening");
//     });
//   })
//   .catch(() => {
//     console.log("Could not connect to databse!!");
//   });

// Revision
const connectDB = require("./config/database");
const User = require("./models/user");
const express = require("express");
const app = express();

app.use(express.json());

// http://localhost:8888/signup
app.post("/signup", async (req, res, next) => {
  const user = new User(req.body);

  await user
    .save()
    .then(() => {
      res.send("User Saved Successfully!");
    })
    .catch((err) => {
      res.status(err).send("User Saving Failed!");
    });
});

// http://localhost:8888/userByEmail
app.get("/userByEmail", async (req, res, next) => {
  userEmail = req.body.email;

  try {
    const userWithEmail = await User.find({ email: userEmail });
    if (userWithEmail.length === 0) {
      return res.status(404).send("No user found with this email");
    } else {
      res.send(userWithEmail);
    }
  } catch (error) {
    res.status(500).send("Error while listing user by email!", error);
  }
});

// http://localhost:8888/users
app.get("/users", async (req, res, next) => {
  const users = await User.find({});
  try {
    if (!users) {
      res.status(404).send("No users found");
    } else {
      res.send(users);
    }
  } catch (error) {
    res.status(500).send("Error while listing the users", error);
  }
});

// http://localhost:8888/user
app.delete("/user", async (req, res, next) => {
  const userId = req.body.userId;

  try {
    const deletedUser = await User.findByIdAndDelete(userId);
    if (deletedUser === null) {
      res.status(404).send("No user found with this id");
    } else {
      res.send("User Deleted Successfully");
    }
  } catch (error) {
    res.status(500).send("Error While Deleting user");
  }
});


// http://localhost:8888/user
app.patch("/user", async (req, res, next) => {
  const userId = req.body.userId;
  const data = req.body;

  try {
    await User.findByIdAndUpdate({ _id: userId }, data);

    res.send("Updated User");
  } catch (error) {
    res.status(500).send("Error while updating User");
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
