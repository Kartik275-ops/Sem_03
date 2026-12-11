const express = require("express");
 const app = express();

 

let port = 8080;

 app.listen(port,()=>{
    console.log(`app is listening on  port ${port}`);
 });

app.get("/apple",(req,res)=>{
res.send("you contactyed apple path");
});

app.get("/orange",(req,res)=>{
res.send("hello ,i am orange path");
});

app.get("/",(req,res)=>{
res.send("you contactyed root path");
});

app.get("/:username/:id",(req,res)=>{
  let {username,id} = req.params;

res.send(`welcome to the page of@${username}`);
});

app.get("/search",(req,res)=>{
   console.log(req.query);
   res.send("no result");
});


app.get("/*splat",(req,res)=>{
res.send("this path is not exist");
});





//  app.use((req,res) =>{
//    console.log("request recieved");
//    res.send({
//             name: "apple",
//             color: "red",
//    });
//  });
 

