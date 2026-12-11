const express = require("express");

const app = express();

const port = 8080;

app.use(express.urlencoded({ extended: true}));  //it is work for sending request is in url form
app.use(express.json());    //it is work for your request is in the form of json format

app.get("/register",(req,res)=>{
  res.send("standard GET response");
});
app.post("/register",(req,res)=>{
   let {user , password} = req.body;
  res.send(`standard POST response.Welcome ${user}!  `);
});

app.listen(port,()=>{
    console.log(`Listening to port ${port}`);
});
