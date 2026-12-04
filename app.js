const express = require('express');

const app = express()

//rest.api
app.get('/hello',(req,res)=>{res.send("hi good afternoon")}); 


app.get("/my_name",(req,res)=>{
    res.send("my name is jeffrin")});

const port = 3000;

app.listen(port);
           