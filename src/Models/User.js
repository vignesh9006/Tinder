const mongoose = require('mongoose');
const jwt =require('jsonwebtoken');
const bcrypt = require('bcrypt');
const  UserSchema = new mongoose.Schema({
    firstName :{
        type : String,
    },
    lastName:{
        type: String,
    },
    email:{
        type: String,
        required: true,
        unique: true,

    },
    password:{
        type: String,
        required: true,
        
    }

}, {timestamps : true})

UserSchema.methods.getJwtToken =  function(){
    const user = this;
    const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, { expiresIn: "1d" });
    return token;
}

UserSchema.methods.validatePassword = async function(enteredPassword){
    const user = this;
    return await bcrypt.compare(enteredPassword, user.password);    
}

module.exports = mongoose.model("User",UserSchema);