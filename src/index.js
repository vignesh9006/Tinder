const express = require('express');
const app  = express();


app.use("/",(req,res)=>{
    console.log("this First Page");
})
app.listen(3000,()=>{
    console.log("Server started successfully");
})
