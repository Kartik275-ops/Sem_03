// function savetodb(data,success,failure){
//     let internet = Math.floor(Math.random()*10) + 1;
//     if(internet > 4){
//         success();
//     }else{
//        failure();
//     }
// }


// savetodb("apna college", ()=>{
//    console.log("data saved successfully");
//       savetodb("hello world", ()=>{
//           console.log("data2 saved successfully");
//                                    }, ()=>{
//                                    console.log("data2 not saved successfully");
//                                    }
//                );
// },
// ()=> {
//     console.log("data not saved successfully");
// }
// );


// function savetodb(data){
//     return new Promise((resolve,reject)=>{
//         let internetspeed = Math.floor(Math.random()*10)+1;
//         if(internetspeed > 4){
//             resolve("success : data was saved");
//         }else{
//             reject("failure : weak connection");
//         }
//     });
// }

// savetodb("apna colege").then(()=>{console.log("data1 saved"); return savetodb("hello world")}).then(()=>{console.log("data2 saved");}).catch(()=>{console.log("promise was rejected");});



// async function greet(){
//     return "hello i am your new king";
// }

// function getnumber(){
//    return new Promise((resolve,reject)=>{
//    setTimeout(()=>{
//      let num = Math.floor(Math.random()*10)+1;
//     console.log(num);
//     resolve();
//    },1000);
//    });
// }

// async function demo(){
//    await getnumber();
//    await getnumber();
//    await getnumber();

// }

let btn = document.querySelector("button");
let url = "https://dog.ceo/api/breeds/image/random";

// btn.addEventListener("click",async ()=>{
//   let fact = await getfacts();
//   let p = document.querySelector("#result");
//   p.innerText = fact;
// });


// let url = "https://catfact.ninja/fact";


// fetch(url)

// .then((response)=>{
//   console.log(response);
//   response.json().then((data)=>{
//    console.log(data);
//   });
// })
// .catch((err)=>{
//    console.log("error- ",err);
// });

//  async function getfacts(){

// try{
//     let res = await fetch(url);
//     let data = await res.json();
//     console.log(data.fact);

//     let res2 = await fetch(url);
//     let data2 = await res2.json();
//     console.log(data2.fact);
// }catch(e){
//    console.log("error-",e);
// }


// try{
//    let res = await axios.get(url);
//   return res.data.fact;
// } catch (e) {
//    console.log("error-",e);
//    return "no fact found";
// }

// }


btn.addEventListener("click",async ()=>{
  let link = await getimage();
   let img = document.querySelector("#result");
   img.setAttribute("src",link);
});

async function getimage(){

   try{
   let res = await axios.get(url);
  return res.data.message;
} catch (e) {
   console.log("error-",e);
   return "no image found";
}
}






