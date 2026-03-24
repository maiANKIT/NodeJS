// // // function callback(){
// // //     console.log("ankit is calling a callback function");
// // // }

// // // const add = function(a, b, callback){
// // //     var result = a + b;
// // //     console.log("result: "+result);
// // //     callback();
// // // }

// // // add(3, 4, callback);

// // //fs & os library is very important
// // var fs = require('fs'); //fs ek aisa function jo automatically ek file create krta jo jo tumhe uske andar chahiye 
// // var os = require('os'); //ye ek library jo user ki sari details iske andar store hoti h jis hm extract kr skte h niche jaise given h

// // var user = os.userInfo();
// // console.log(user);
// // console.log(user.username);

// // fs.appendFile("greeting.txt", "Hi, "+ user.username+"!\n", () =>{
// //     console.log("file is created"); 
// // }) //jitni baar save karenge utni baar ye add text karega

// // console.log(os); //yadi ye karenge toh fs & os kya kya kr skta h sb kuchh pta chl jaiga
// // console.log(fs);

// //har ek file server.js se link hota
// const notes = require("./notes.js");

// var _ = require("lodash") //loadash ko import/access k liye hm log _ ka use krte h & agar normal naam bhi denge toh chl jaiga

// //lodash is most used

// //lodash ek aisa tool/library h jo hme data se deal krne madad krta h iske andr bahut se inbuilt function

// var age = notes.age;
// // var _ = require("lodash");

// var result = notes.addnumber(age+18, 10);
// console.log(age);

// console.log(result);

// var data = ["person", "person", 1,2,1,2, "name", "age", "2"];
// var filter = _.uniq(data);
// console.log(filter);

// console.log(_.isString('ankit'));

//json is basically is string in which all data is well structured and light weight

//express js install krte h

const express = require('express');
const app = express();

app.get('/', function(req, res){
    res.send("Welcome ji...How can i help you.")
})

app.get('/hello', function(req, res){
    res.send("Can you provide this")
})

app.get('/idli', function(req, res){
    res.send("Welcome to south india we love to provide idli")
})

app.listen(3000, ()=>{
    console.log("listening on port 3000") //ye bta rha ki server active hogya yadi ye print hoga tb teminal pr
}); //ye bta rha ki ye server active h jaha pr chize hm access kr skte h