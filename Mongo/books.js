const mongoose = require('mongoose');



main()
   .then((res)=>{
        console.log("MongoDB connected successfully");
    })
     .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/amazon');

}


const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    author: { 
        type: String,
    },
    price: {
        type: Number,
    },

});

const Book = mongoose.model("Book", bookSchema);

let book3 = new Book({
   title: "Mathematics ",
   author: "RS Aggrawal",
   price: 1200,
});

book3
    .save()
    .then((res)=>{
        console.log(res);
    })
    .catch((err)=>{
        console.log(err);
    });
