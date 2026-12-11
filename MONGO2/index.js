const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));




main()
   .then(()=>{
        console.log("MongoDB connected successfully");
    })
     .catch((err )=> console.log(err));



async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
    
}







app.get("/chats", async (req, res) => {
 let chats = await Chat.find();
 console.log(chats);
 res.render("index.ejs", { chats });
});



// New chat route
app.get("/chats/new", (req, res) => {
    res.render("New.ejs");
});



// Create chat route
app.post("/chats", (req, res) => {
    console.log("POST DATA:", req.body);

    let { from, to, msg } = req.body;

    let newchat = new Chat({
        from: from,
        to: to,
        msg: msg,
        created_at: new Date()
    });

    newchat.save()
        .then(() => {
            console.log("Chat saved:");
              res.redirect("/chats");
           
        })
        .catch((err) => {
            console.log(err);
            res.status(500).send("Error saving chat");

        });
 
});





app.listen(8080, () => {
    console.log("Server is running on port 8080");
});