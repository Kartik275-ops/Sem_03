const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
   .then((res)=>{
        console.log("MongoDB connected successfully");
    })
     .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');

}

 let chats =[
    {
        from: "Alice",
        to: "Bob",
        msg: "Hello Bob!",
        created_at: new Date()
    },
    {
        from: "Kartik",
        to: "Alice",
        msg: "Hello Alice!",
        created_at: new Date()
    },
    {
        from: "Jashn",
        to: "Alice",
        msg: "Hello Alice!",
        created_at: new Date()
    },
    {
        from: "Amit",
        to: "Alice",
        msg: "Hello Alice!",
        created_at: new Date()
    }

];

Chat.insertMany(chats)
    .then((res) => {
        console.log("Chats saved successfully:", res);  
    });
    