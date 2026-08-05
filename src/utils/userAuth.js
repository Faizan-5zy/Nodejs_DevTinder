//10  Authentication, JWT & Cookies
const jwt = require("jsonwebtoken");
const User = require("../models/user");

// const userAuth=(req,res,next)=>{
//     const userToken = 'abc'
//     const isUserAuthorised = userToken ==='abc'
//     if(isUserAuthorised){
//         next()
//     }else{
//         res.status(401).send('User not Authorised!')
//     }
// }

// middleware  
const userAuth = async (req, res, next) => {
  try {
    const cookies = req.cookies;
    const { token } = cookies;

    if (!token) {
      throw new Error("Token is not available!");
    }

    const decodedMessage = await jwt.verify(token, process.env.JWT_SECRET_KEY);

    const { _id } = decodedMessage;

    const user = await User.findById(_id);

    if (!user) {
      throw new Error("User not found!");
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(404).send("User not available:" + error);
  }
};

module.exports = { userAuth };
