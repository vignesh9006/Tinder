const jwt = require("jsonwebtoken");
const User = require("../Models/User");

const userAuth=async(req,res,next)=>{
    const token = req.cookies.token;
    console.log("test", token);
    if(!token){
        console.log("No token provided");
        return res.status(401).json({message:"Unauthorized1233"});  
         }
    
        const decoded =jwt.verify(token, process.env.SECRET_KEY);
        const user = await User.findById(decoded.userId);
        if(!user){
            return res.status(404).json({message:"User not found"});
        }
        req.user=user;
        next();
   
}
module.exports = userAuth;