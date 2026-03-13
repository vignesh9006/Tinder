const validator = require('validator');

const Validations =(req)=>{
const {firstName, lastName, email, password} = req.body;
if(!email || !password){
    throw new Error("Email and password are required");
}
else if(!validator.isEmail(email)){
    throw new Error("Invalid email address");
}
else if(!validator.isStrongPassword(password)){
    throw new Error("Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one symbol");
}
}

module.exports = Validations;