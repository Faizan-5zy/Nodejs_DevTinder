//2 Middleware & Error Handlers 

const express = require("express");
const app = express();

const { adminAuth } = require("../utils/adminAuth");
const { userAuth } = require("../utils/userAuth");

// A-----------------------

// app.get("/User", (req, res) => {
//     // we have to send response back , else it keep on calling , and will fail after certain timeout.
//     console.log("handling user now!")
//     res.send("User Response")
// });

// app.get(
//   "/User",
//   (req, res, next) => {
//     // if there is two request handlers it will always run first. If first dont exist , it will treat as empty reponse request handler , which leads to infinite loading hang. to move to next request handler user next().

//     // res.send("User Response 1");
//     // res.send("User Response 1"); //this will work but throw an error!
//     next();
//     // res.send("User Response 1"); // User Response 2 works But User Response 1 will not work but throw an error!
//   },
//   (req, res) => {
//     res.send("User Response 2");
//   },
// );

// app.get(
//     "/User",
//     (req, res, next) => {
//         next();
//     },
// // these middle request handlers is also called as middlfewares
//   (req, res, next) => {
//     next();
//   },
//   (req, res) => {
//     res.send("User Response 2");
//   },
// );

// app.get("/admin", (req, res, next) => {
//   res.send("Admin");
// });

// app.get("/admin/addUser", (req, res, next) => {
//   res.send("Add User");
// });

// // app.get("/admin/deleteUser", (req, res, next) => {
// //   res.send("Delete User");
// // });

// B-----------------------

// // Authorization
// app.get("/admin/deleteUser", (req, res, next) => {
//   const token = 'xyzf'
//   const isAdminAuthorised= token === "xyz"
//   if(isAdminAuthorised){
//     res.send("Delete User");
//   }else{
//     // http status code
//     res.status(401).send("Unauthorised access to delete user")
//   }
// });

// Auth Example:

// app.use('/admin',(req,res,next)=>{
//   const token = "xz"
//   const isAdminAuthorised = token === 'xyz'
//   if(isAdminAuthorised){
//     next()
//   }else{
//     res.status(401).send("Unauthorised Admin")
//   }
// })

// app.get('/admin/getAllData',(req,res,next)=>{
//   res.send('All Data sent')
// })

// app.get('/admin/deleteUser',(req,res,next)=>{
//  res.send("User deleted")
// })

// app.listen(7777, () => {
//   console.log("Server is listening in port 7777...");
// });


// C-----------------------

// middleware to check admin authorization

// Example 1:
// app.use('/admin',(req,res,next)=>{
//   const token = "xz"
//   const isAdminAuthorised = token === 'xyz'
//   if(isAdminAuthorised){
//     next()
//   }else{
//     res.status(401).send("Unauthorised Admin")
//   }
// })

// app.get('/admin/getAllData',(req,res,next)=>{
//   res.send('All Data sent')
// })

// app.get('/admin/deleteUser',(req,res,next)=>{
//  res.send("User deleted")
// })


// middleware replaced all code above 
// Example 2:

app.use("/admin", adminAuth);

app.get("/admin/getAllData", (req, res, next) => {
  res.send("All Data sent");
});

app.get("/admin/deleteUser", (req, res, next) => {
  res.send("Deleted user successfully");
});

// D-----------------------

// middleware for user authorisation

app.use("/user", userAuth);

app.get('/user/userData',(req,res,next)=>{
  res.send('User Data Sent!')
})
app.get('/user/userDelete',(req,res,next)=>{
  // res.send('User Data Deleted!')
  throw new Error ("Something went wrong!")

})

// E-----------------------

// middleware for error handling 
// matches all route ('/')
app.use("/",(err,req,res,next)=>{
  // try {
    
  // } catch (error) {
  //   res.status(500).send('Error Occured and handled.')
  // }

  if(err){

    res.status(500).send('Error Occured and handled.')
  }
})

// app.get('/errorHandling',(req,res)=>{
//   throw new Error ("Something went wrong!")
// })

app.listen(7777, () => {
  console.log("Server is listening in port 7777...");
});
