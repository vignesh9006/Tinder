 require('dotenv').config();;
const express = require('express');
const DbConnection = require('./DbConnection');
const User = require('./Models/User');
const validator = require('validator');
const bcrypt = require('bcrypt');
const Validations = require('./utils/validation');   
const cookieParser =require('cookie-parser');
const jwt = require('jsonwebtoken');
const userAuth = require('./Middleware/userAuth');


DbConnection();

const app = express();
app.use(express.json());
app.use(cookieParser());


app.post("/signUp", async (req, res) => {
    try{
    const { firstName, lastName, email, password } = req.body;
    console.log("test", firstName, lastName, email, password);
    const hashedPassword = await bcrypt.hash(password,10);
    const user = new User({
        firstName,
        lastName,
        email,
        password: hashedPassword
    })
   await user.save();
   res.status(201).json({message: "User created successfully",user});
}
   catch(err)  {
       res.status(500).send("Error creating user: " + err.message);   
   }
});

app.get("/getUser",async(req,res)=>{
    try{
        const cookies = req.cookies;
        console.log("test", cookies);
        const data = await User.find();
        res.status(200).json({message: "Users retrieved successfully", data});
    }
    catch(err){
        res.status(500).send("Error retrieving users: " + err.message);
    }
})
app.get("/getProfile", userAuth, async (req, res) => {
    try {
        const user = req.user;      
        res.status(200).json({ message: "User profile retrieved successfully", user });
    }
    catch (err) {
        res.status(500).send("Error retrieving user profile: " + err.message);
    }
})



app.post("/signIn",async(req,res)=>{
    try{
        const {email,password} = req.body;
        console.log("test", req.body);
        const user = await User.findOne({email});
        if(!user){
          return res.status(404).json({message:"Invalid Credentials"});
        }
        const isValidPassword = await user.validatePassword(password);
        if(!isValidPassword){
            res.status(404).json({message:"Invalid Credentials"});
        }
        else{
            console.log("process.env.SECRET_KEY",process.env.SECRET_KEY);
            
               const token =  user.getJwtToken();
             res.cookie("token", token, { httpOnly: true });

            res.status(200).json({message:"Sign in successful", user});
        }
    }
    catch(err){
        res.status(500).send("Error signing in: " + err.message);
    }
})

app.patch("/updateUser/:id",async(req,res)=>{
    try{
        const {id} =req.params;
        const data = req.body;
        const updatedData = await User.findByIdAndUpdate(id,data,{new:true});
        res.status(200).json({message: "User updated successfully", updatedData});
    }
    catch(err){
        res.status(500).send("Error updating user: " + err.message);
    }
})

app.delete("/deleteUser/:id",async(req,res)=>{
    try{
        const {id}= req.params;
     const user= await User.findByIdAndDelete(id);
     if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
        res.status(200).json({message: "User deleted successfully", user});
    }
    catch(err){
        res.status(500).send("Error deleting user: " + err.message);
} })

app.use("/user/:id", (req, res) => {
    const { id } = req.params;
    console.log("test", id);

    res.send("this is the first page");

})
app.get("/cd", (req, res) => {
    res.send("this is another page");
});



app.listen(3000, () => {
    console.log("Server started successfully");
})
