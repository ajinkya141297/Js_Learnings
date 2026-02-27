
/* clouser in javascript 
 
/* 
closure
A closure is created when a function is defined inside another function. 
The inner function has access to the outer function’s variables, even after the outer function has finished executing. 




lexical scope works 
suppose we have outer & inner function then outer function has access to inner even execuation of outer function is done.


 in case of normal function, once function called  then varialbes or
  parameter are  used in function are not called again , but with help of clouser we can axcess them.



  Lexical scoping:  which means that functions have access to variables
                                       in their scope at the time they were defined.

*/














var sum = function(a,b,c){
    return {
        sumoftwo: function(){
            return a + b;      // You need to return the result a+b here
        },
        sumofthree: function(){
            return a + b + c; // You need to return the result a+b+c here
        },
    }
}

var store = sum(3, 4, 5); 
 
console.log(store.sumoftwo());   // 7
console.log(store.sumofthree()); // 12

/*
concept 
Outer Function (sum vaiable):

The function sum is defined with three parameters: a, b, c.

It returns an object containing three methods (sumoftwo, sumofthree),
 which will access and operate on the variables a, b, c from the outer scope.

 Inner Functions:
These functions (sumoftwo, sumofthree) are closures because,
  they "remember" the variables (a, b, c) from their outer scope (the sum function),
   even though the outer function has finished executing.
Closure:

A closure is formed because the inner functions can access variables (a, b, c) 
that were defined in their outer function's scope (the sum function).
 Even though sum has finished execution, its variables persist in memory and are accessible to the inner functions.

*/

function outerFunction() {
    let outerVariable = 'I am from outer function'; 
    
    // Outer function ==> defines a local variable outerVariable
    // outerFunction returns the innerFunction when it is called          
                                    
    // Inner function (closure)
    function innerFunction() {
        console.log(outerVariable);     // innerFunction can access outerVariable
    }

    return innerFunction;                    // Returns the inner function
} 

const closure = outerFunction();                // outerFunction executes and returns innerFunction
//outerFunction() is invoked, the inner function is returned and stored in the variable closure.

closure();                               // Logs: "I am from outer function"

//innerFunction (now a closure) still has access to outerVariable even though outerFunction has finished executing.








function outer() {
    let outerVariable = "I am outer function";
      function inner() {
        console.log(outerVariable);
    }
    return inner()
}
outer();

 // Create a closure by calling outerFunction let closure = outer();





function outer(){
    let username="ajinkya";
   
    function innerone(){
        console.log("inner", username);
    }
    function innertwo(){
            console.log("innertwo", username);
           
    }
    innerone();
    innertwo();
    }
    outer();
    
    










function multiplie(factor){
    return function(x){
        return x * factor;
    };
}

    let double =multiplie(2);
    let triple =multiplie(3);
    console.log(double(5)); 
   


    console.log(triple(5));
////


function setupButton() {
    let count = 0;
     document.getElementById('myButton').addEventListener('click', function() {
 
      count++; 
     console.log(`Button clicked ${count} times`);
    }); } 
  setupButton();