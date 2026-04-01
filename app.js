require("./xyz.js")   
// one module into another

require("./sum.js")
var name = "namestay nodejs";

var a = 10;

var b = 20;

calculateSum(a,b);

// console.log(name);
// console.log(a+b);

// console.log(global);   this will prent the window in my screen 

// and this willprint the empty object in my screen
// console.log(this);

// after that we are using the global this    which is pointing to the same window

// console.log(globalThis)
// this not  a copy this is just the reference

console.log(globalThis === global);

// this will print true they both are equal 