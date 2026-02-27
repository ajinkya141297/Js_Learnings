 // IIFE

// parentheses ()(), when function execuate after compeltion of paratneses 
// first() is for function ,second is for Immediately Invoking that function that ==> (fun)()

// golbal scope variable created problem for as they can accessess throughout  that function,
//     for avoid them we uses IIfE


(function(){
  console.log("IFFE invoked function");
})();
// ==> This runs immediately!

 
var result = (function() {
    var x = 10;
    var y = 20;
    return x + y;
})();
console.log(result); // Output: 30


var x = 10; // Global scope

(function() {
  var y = 20; // Local scope inside the IIFE
  console.log(x + y); // Accessing variables from both the global and local scope
})();

console.log(x); // Outputs: 10
console.log(y); //  but y is not accessible here
// console.log(y); // This would cause an error because y is not in the global scope
