const mongoose = require("mongoose");

const DbConnection =async () =>{
try{
    if  (!process.env.MONGO_URI) {
  throw new Error("MONGO_URI not defined in environment");

}
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connected successfully");
}
catch(err){
    console.log("Error connecting to database",err);
    }

}
module.exports = DbConnection;