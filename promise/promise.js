 /* What Are JavaScript promises? 
A promise is an asynchronous action,operation
Promise object represents the eventual compeletion or failure of an asynchronous action. 


Promise is a constructor function, so we need a new to create a Promise.
 It takes a function, as it's argument, with two parameters: resolve and reject

A JavaScript promise is created with the help of the new keyword. Here’s the general syntax: 

let some_action = new Promise(function(resolve, reject){  // Perform some work})

takes two parameters, resolve and reject. The promise is either fulfilled or rejected.
Resolve Parameter
The resolve parameter is used when we want the promise to succeed.

Reject Parameter
The reject is used when we want to catch the failure.

There are three states:

1.Pending -   The promise is pending when it's created. 
            This means that the promise is yet to be fulfilled and the underlying operation is not yet performed. 

2.Fulfilled - This state indicates that the operation has finished and the promise is fulfilled with 
            a value/result. 

3.Rejected -  This means that an error occurred during the process and the promise has been denied execution.


 If a promise is fulfilled, then some piece of code must be executed.
 And if it's rejected, then error handling must be performed.
 
1. then(callback) is invoked to attach a callback when the promise is resolved/fulfilled.
2. catch(callback) method is invoked to attach a callback when the promise is rejected. 


const p =new Promise((resolve,reject) =>{
    setTimeout(()=>{
    resolve("promise resolved values!!");
},1000);
});



promises methods
1. Promise.all()method accepts an iterable Object, such as an Array of promises as an input and returns a single promise

*/
const promise1 = new Promise((resolve, reject) => {
  setTimeout(resolve, 300, "resolved");
}); //will be resolved after 300ms

const promise2 = 93; //non-promise

const promise3 = new Promise((resolve, reject) => {
  setTimeout(resolve, 100, "resolved2");
}); // will be resolved after 100ms

Promise.all([promise1, promise2, promise3])
  .then((values) => {
    console.log(values);
  })
  .catch((err) => {
    console.log(err);
  });

//expected output: [ 'resolved', 93, 'resolved2' ]


// 2.Promise.any() takes an iterable Object, such as an Array of promises as an input. 
// Once a promise is fulfilled, 
// a single promise is returned and the promise is resolved using the value of the promise.
  
//  ----------------------------------------------------------------------------------------------------
  
  
//   Promise.all()   it is static method used to take no of promises (iterable) as input and return an single promise.
  
//   This returned promise fulfills when all of the input's promises fulfilled,
//   rejects when any of the input's promises rejects,
  
 // example
const p1 = Promise.resolve(3);
const p2 = 1337;
const p3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("hello");
  }, 100);
});

Promise.all([p1, p2, p3]).then((values) => {
  console.log(values); // [3, 1337, "hello"]
});
  
  
  
//   note: if the iterable contains non-promise values, they will be ignored, but still 
//         counted in the returned promise array value (if the promise is fulfilled)
  
//   --------------------------------------------------------------------------------------
//    Promise Chaining:
   
//    Promises are useful when you have to handle more than one asynchronous task, one after another. 
  
  
  
  
 // 2. Promise.allSettled()
  //   returns a single promise that resolves after all of the input promises have settled 
  // (either fulfilled or rejected)
  
//3. Promise.race() 
  //returns a single promise that resolves or rejects
  //  as soon as one of the input promises resolves or rejects.

  // first occurance promise showsed in result
  
  const po1 = new Promise((resolve) => setTimeout(resolve, 500, "First"));
const po2 = new Promise((resolve) => setTimeout(resolve, 100, "Second"));

Promise.race([po1, po2]).then((value) => console.log(value)); // "Second"




//4. Promise.reject() :returns a promise that is rejected with the given reason.