// const favorite = "Avatar";

// let guess = prompt("Guess my favorite movie");

// while((guess != favorite )&& (guess != "quit")){
//     guess = prompt("please try again");
// }

// if(guess == favorite){
//     console.log("congrats!!");
// }






// let todo =[];

// let req = prompt("Enter your request");

// while(true){
//     if(req == "quit"){
//         console.log("quitting the App");
//         break;
//     }else if(req == "list"){
//           console.log("-----------------");
//           for(let i=0; i<todo.length;i++){
//             console.log(i , todo[i]);
//           }
//              console.log("-----------");
//         }else if(req == "add"){
//              let task = prompt("enter the task you want to add");
//              todo.push(task);
//              console.log("task added");
//         }else if(req == "delete"){
//             let idx = prompt("Enter the task index");
//             todo.splice(idx,1);
//             console.log("task deleted");
//         }else{
//             console.log("Wrong request");
//         }

//         req = prompt("Enter your request");

// 




// const max = prompt("enter the max number");

// const random = Math.floor(Math.random() * max) + 1;

// let guess = prompt("guess the number");

// while(true){
//     if(guess == "quit"){
//         console.log("user quit");
//         break;
//     }else if(guess == random){
//             console.log("you are match the guess!!congrats", random);
//             break;
//     } else if(guess < random){
//         guess = prompt("hint: your guess was too small. Please try again");
//     }else{
//         guess = prompt("hint: your guess was too large .Please try again");
//     }
  
// }




// const calculator = {
//     add: function(a,b){
//         return a+b;
//     },
//     sub: function(a,b){
//         return a-b;
//     },
//     mul: function(a,b){
//         return a*b;
//     },
// };





// const sum = (a,b) => {
//     console.log(a+b);
// };


// //set time out function

// setTimeout(() => {
//        console.log("apna collrge");
// },8000);





const object = {
    message: 'hello, World!',

    logmessage(){
        console.log(this.message);
    }
};

setTimeout (object.logmessage, 1000);


