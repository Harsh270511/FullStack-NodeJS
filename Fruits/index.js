// //This is the file in same directories that will requires other file which we have to export 
const apple=require("./apple");
const banana=require("./banana");
const StrawBerry=require("./straw");
let Fruits=[apple, banana, StrawBerry];
module.exports= Fruits;