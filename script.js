/////promesis
// let hero = new Promise((resolve , rejec)=>{
//     let success = true ;
//     setTimeout(() => {
//     if(success)
//     {
//         resolve("Program will be run");
//     }
//     else
//     {
//         rejec("Kindly solve the all bugs");
//     }
//     }, 3000);
// });
// console.log(hero);

// let hero = new Promise((res, rej)=>{
//     let num = Math.floor(Math.random()*10);
//     if(num % 2 === 0)
//     {
//        res("Number is  even " + num);
//     }
//     else
//     {
//         rej("Number is odd " + num);
//     }
// });
// hero.then(function(data){
//     console.log("This is : " , data);
// }).catch(function(error){
//     console.log("Error occur :" , error);
// }).finally(function(){
//     console.log("Your work will be done and your output will be generated Always");
// });
  ////////////////Promesis Channing
// let hero = new Promise((resolve , reject)=>{
//     setTimeout(() => {
//         resolve(2);
//     }, 3000);
// });
// hero.then(function(data){
//     console.log("step 1 : " , data);
//     return data * 2;
// }).then(function(data){
//     console.log("step 2 : " , data)
//     return data * 2;
// }).then(function(data){
//     console.log("step 3 : " , data);
//     return 
// }).catch(function(error){
//     console.log("Error will be occure : " ,error);
// }).finally(()=>{
//     console.log("Your program will be executed ");
// })


/////////////////fetch in promesis
//////fetch() kesi server saye data lay anay k leay use hota hai fetch() promesis 
// return krta hai jab fetch() complete ho jata hai tw .then() ek response object dyta hai or woo
// direct use nahi kr rahay hotay ous k leay response.json() method use krtay han ya bhi promesis return krta hai 
// or .then() phir ous ka data print kr k dayta hai....

// console.log("Step 1 : hello Guys");
// fetch("https://fakestoreapi.in/api/products").then(function(response){
//     console.log(" Step 2 : Han bhai data a raha hai zara wait kro");
//     return response.json();
// }).then(function(data){
//     console.log("Step 3 : Han bhai ready honaye mai bus kuch kadam dour han ham...");
//     console.log(data);
// }).catch(function(error){
//     console.log("Error will be occur : " , error);
// }).finally(function(){
//    console.log("Finally done the work")
// })


/// same example in setTimeout

// let hero = new Promise((resolve , reject)=>{
//     setTimeout(() => {
//         console.log("# second k ba program run ho jaye ga...");
//         resolve();
//     }, 8000);
// });
// hero.then(function(){
//     return fetch("https://fakestoreapi.in/api/products");
// }).then(function(response){
//     console.log("Thora or wait kro ap");
//     return response.json();
// }).then(function(data){
//     console.log("Data yahan saye a  raha hai after json mai convert hony k bad");
//     console.log(data);
// }).catch(function(error){
//     console.log("Error will be : " , error);
// }).finally(function(){
//     console.log("Finally data  will be printed ");
// });


////promessi.all ka mtlab hota hai k ham jab taak sab promesis run na ho jayn tw ya wait krta hai or agr  ak bhi reject hoie
///tw catch error print krta hai es ko data  array mai bhajtay han......


// let p1  = new Promise((resolve, reject)=>{
//   setTimeout(() => {
//     console.log("This data will be printed know");
//     resolve("Data will be resolve");
//   }, 2000);
// });

// let p2 = new Promise((resolve , reject)=>{
//   setTimeout(() => {
//     console.log("This is P2 data will be printed");
//     resolve("This data is also resolve");
//   }, 1000);
// });

// let p3 = new Promise((resolve , reject)=>{
//   setTimeout(() => {
//     console.log("This is P3 data will be printed");
//     resolve("This P3 data is also resolve");
//   }, 500);
// });

// Promise.all([p1, p2 , p3]).then((result)=>{
//   console.log("Data will be printed");
//   console.log(result);
// }).catch((error)=>{
//   console.log("Error will be occure :" , error);
// })


///promesis allsetteled() 
//Ye tabhi resolve hota hai jab saare promises complete ho jayein, chahe resolve ho ya reject.
//Ye hamesha ek array of results return karta hai, jisme har promise ka status (fulfilled / rejected) likha hota hai.

// let p1 = new Promise((resolve , reject)=>{
//   setTimeout(() => {
//     console.log("This is  Promesis 2nd type");
//     resolve("yes reolved")
//   }, 2000);
// })

// let p2 = new Promise((resolve , reject)=>{
//   setTimeout(() => {
//     console.log("This is  Promesis 2nd type");
//     resolve("yes this  is also  reolved");
//   }, 2000);
// })
// let p3 = new Promise((resolve , reject)=>{
//   setTimeout(() => {
//     console.log("This is  Promesis 2nd type");
//     reject("reject the APi");
//   }, 2000);
// })
// Promise.allSettled([p1,p3,p2]).then(function(result){
//   console.log("Data printed....");
//   console.log(result);
// }).catch(function(error){
//   console.log("Error ocuured :" , error);
// });


//Promise.race()
// 👉 Ye tabhi resolve/reject hota hai jab pehla promise complete ho jaye (sabse fast).
// ✅ Use case: Jab hume sirf fastest response chahiye.
// Example: Multiple servers try karo → jo pehle reply kare wahi use karlo...


// function findServer(serverName , time , success = true){
//   return new Promise((resolve , rejcet)=>{
//     setTimeout(() => {
//       console.log("This will be fastest data printed ");
//       if(success)
//       {
//         resolve(`Your  server ${serverName} are ${time}sec. They are fatest server`);
//       }
//       else
//       {
//         rejcet(`${serverName} is rejected`);
//       }
//     }, time);
//   });
// };
// let server1 = findServer("LAN" , 10);
// let server2 = findServer("LAN" , 30);
// let server3 = findServer("LAN" , 0.1);

// Promise.race([server1, server2,server3]).then((result)=>{
//   console.log("Your data will be printed");
//   console.log(result);
// }).catch((error)=>{
//   console.log("Error will be printed" , error)
// })

function any(serverName , time , success = true)
{
  return new Promise((res , rej)=>{
    setTimeout(() => {
      console.log("your data will be printed");
     if(success)
     {
       res(`Your server name is : ${serverName} they will start in ${time}sec`);
     }
     else
     {
      rej(`${serverName} is rejected`);
     }
    }, time);
  });
};
let user1 = any("Lan" , 10 , false);
let user2 = any("Wan" , 0, true);
let user3 = any("Man" , 0, false);

Promise.any([user1 , user2 , user3]).then((result)=>{
  console.log(result);
}).catch((err)=>{
  console.log("Error Occur : " , err);
});
