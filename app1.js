// // requires maths.js file in same directories
// let num=5;
// for(let i=0; i<num; i++){
//   console.log(i);
// }
// let args= process.argv;
// for(let i=2; i< args.length; i++){
//   console.log("Hello Mr/Mrs-->", args[i]);
// }
// let someValue = require("./maths");
// console.log(someValue);

// let mathsFxn= require("./maths");
// console.log(mathsFxn);
// console.log(mathsFxn.sum(12,10));
// console.log(mathsFxn.sub(12,10));
// console.log(mathsFxn.mult(5,5));
// console.log(mathsFxn.g);
// console.log(mathsFxn.PI);

//----------------------------------------------------------------------------------

// // requires Fruits folder in other directories
// let fruitsInfo= require("./Fruits");
// console.log(fruitsInfo);
// console.log(fruitsInfo[1].name);

//----------------------------------------------------------------------------------
// //using the global package of figlet
// const fig = require("figlet");  
// fig("Harsh Maurya", function (err, data) {
//   if (err) {
//     console.log("Something went wrong...");
//     console.dir(err);
//     return;
//   }
//   console.log(data);
// });
//----------------------------------------------------------------------------------

// //using import-->
// import {sum, PI} from "./maths.js";
// console.log(sum(12,12));

//----------------------------------------------------------------------------------

// // importing random-words from npm.com
import { generate, count } from "random-words";
console.log("The random words is generated: ",generate());