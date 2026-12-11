const mongoose = require('mongoose');



main()
   .then((res)=>{
        console.log("MongoDB connected successfully");
    })
     .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');

}



const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number
})



const User = mongoose.model("User", userSchema);

User.find({age: {$gt: 25}})
    .then((res)=>{
        console.log(res[0].name);
    }).catch((err)=>{
        console.log(err);
    })

// User.insertMany([
//     { name: "Adam", email: "adam@gmail.com", age: 25 },
//     { name: "Eve", email: "eve@gmail.com", age: 23 },
//     { name: "John", email: "john@gmail.com", age: 30 },
// ]).then((res)=>{
//     console.log(res);
// });

// const user1 = new User({
//     name: "Adam",
//     email: "adam@gmail.com",
//     age: 25,
// });

// user1.save();