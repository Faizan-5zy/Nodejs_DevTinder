// 1 Route Handlers

const express = require("express");
const app = express();

// A------------------------------

// request handler  routes
// http://localhost:7777/test
app.use("/test", (req, res) => {
  res.send("test");
});

// this can also match /Hello , /Hello/123 ,/Hello/abc . Still it will give same response.
// http://localhost:7777/hello
app.use("/Hello", (req, res) => {
  res.send("Hello");
});

// http://localhost:7777/
// app.use("/", (req, res) => {
//   res.send("Route fallback dashboard");
// });

// B------------------------------

// Advanced Routing Techniques
// http://localhost:7777/abc
// app.get("/abc", (req, res) => {
//   res.send({ firstname: "Lee", lastname: "Cooper" });
// });

// "?" here b is optional ... so abc , ac will work same 
// http://localhost:7777/ac
// app.get("/ab?c", (req, res) => {
//   res.send({ firstname: "Lee", lastname: "Cooper" });
// });

// "+" here b can be many like "bbbbbbbb" start and end should be a & c . So abc , abbbbc , ac  work here
// http://localhost:7777/abbbbbbbc
// app.get("/ab+c", (req, res) => {
//   res.send({ firstname: "Lee", lastname: "Cooper" });
// });


// "*" here between ab and cd there can be any thing , but starting ab and ending cd is must , So abcd , ab123WEcd works
// http://localhost:7777/ab123WEcd
// app.get("/ab*cd",(req,res)=>{
//  res.send({ firstname: "Lee", lastname: "Cooper" });
// })

// here bc is grouped and is optional , so abcd ,ad works but not acd or abd
// http://localhost:7777/ad
// app.get('/a(bc)?d',(req,res)=>{
//  res.send({ firstname: "Lee", lastname: "Cooper" });
// })

// here bc is grouped and is + , so abcd ,abcbcbcbcbcd works but not acd or abd because it must end with cd and start with ab
// http://localhost:7777/abcbcbcbcd
// app.get('/a(bc)+d',(req,res)=>{
//  res.send({ firstname: "Lee", lastname: "Cooper" });
// })

// REGEX can also be written within the route 

// C------------------------------
// Request handlers

// this will only handle Get http method
// http://localhost:7777/user
app.get("/user", (req, res) => {
  // Data is get from DB
  res.send({ firstname: "Ismail", lastName: "Faizan" });
});

// this will only handle Post http method
// http://localhost:7777/user
app.post("/user", (req, res) => {
  // Data stored in DB
  res.send("Data Posted To DB successfully!");
});

// this will only handle Delete http method
// http://localhost:7777/user
app.delete("/user", (req, res) => {
  // Data removed from DB
  res.send("User Deleted Succesfully!");
});


// This method will handle all http methods , other http methods wont get chance to execute. So it is placed at the last.
app.use("/user", (req, res) => {
  res.send("This method will handle all http methods!");
});


// D---------------------------------


// Dynamic Routes : Params extraction from request body , ":" means dynamic route

// http://localhost:7777/emp/555
app.get('/emp/:empId',(req,res)=>{
  console.log(req.params)
  res.send("Dynamic Routes")
})


// http://localhost:7777/emp/555/Faizan/pw123
app.get('/emp/:empId/:empName/:empPassword',(req,res)=>{
  console.log(req.params)
  res.send("Dynamic Routes")
})

// E-------------------------------

// Query extraction from request body
// http://localhost:7777/emp?empId=101
// http://localhost:7777/emp?empId=101&password=123
// http://localhost:7777/emp?empId=101&age=23
// app.get('/emp',(req,res)=>{
//     console.log(req.query)
//     res.send('Employee Details...')
//   })
  
  // -------------------------

// after listening callabck method
app.listen(7777, () => {
  console.log("Server is listening in port 7777...");
});
