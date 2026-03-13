const validation = (req,res,next)=>{
    let token = "xyz";
    if(token === "xyz"){
        console.log("valid token");
         next();
    }
    else{
        res.status(401).json({message:"Unathorized"})
    }
   
}
 
module.exports = validation;