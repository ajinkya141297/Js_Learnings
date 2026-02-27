
// error handling 
// JavaScript provides several mechanisms for handling errors, 
// the most common of which are try, catch, finally, and throw. 
// Let's explore them in detail:

// 1. try  ==> try block contains code that might throw an error or not ( test code).

try {
    let result = 10 / 0;  // Division by zero (not an error in JS but may lead to unexpected results)
    console.log(result);
  } catch (error) {
    console.log('An error occurred:', error);
  }

  

// 3. finally : The finally block will execute regardless of whether an error occurred or not,
//              ensuring that important cleanup actions are taken.
  try {
    let x = 5;
    let y = 0;
    let result = x / y;
    console.log(result);
  } catch (error) {
    console.log('An error occurred:', error.message);
  } finally {
    console.log('This will always run, regardless of an error.');
  }
  
// 4. Throwing Errors with throw:
  // This is helpful when you want to manually trigger an error based on some condition or logic.

  function checkAge(age) {
    if (age < 18) {
      throw new Error('Age must be 18 or older');
    } else {
      console.log('Age is valid');
    }
  }
  
  try {
    checkAge(16);  // Will throw an error
  } catch (error) {
    console.log('Error:', error.message);  // Output: Error: Age must be 18 or older
  }
  

  // 5. Async/Await
   
 // await pauses execution until the request completes.
  async function getData() {

    try {
      const response = await fetch('https://api.example.com/data');  // Fetching data from API
      if(!response.ok)
        throw new Error (` error ,${response.status}`);

          const jsonData = await data.json();  // Parsing JSON response
         console.log(jsonData)
    }
    catch(error){
      console.log("an error occured");
    }
  }
  
  getData();
  
// 6. promises  ==> A Promise in JavaScript is used to eventual completion (or failure) of an asynchronous operation.
 //Promise has three states: 1 . Pending – Initial state, neither fulfilled nor rejected.
 //                          2.  Fulfilled – Operation completed successfully, resulting in a value.
 //                          3.  Rejected – Operation failed, resulting in a reason/error.

let myPromise = new Promise((resolve, reject) => {
    let success = true;
  
    if (success) {
      resolve("Operation was successful!");
    } else {
      reject("Operation failed!");
    }
  });
  
  // Using arrow functions for .then() and .catch()
  myPromise
    .then(result => console.log(result))  // "Operation was successful!"
    .catch(error => console.log(error));  // "Operation failed!" (if rejected)

    /*
    //  1. Promise.all:used to handle multiple promises and wait for all of them to resolve.

           method accepts an Array of promises as an input and returns a single promise .
           
            if any one found reject, first occerane in iterable=>  
                  reject with that first rejection message / error message

****Promise.all: If any of the input promises is rejected, the entire returned promise will immediately reject, 
with the reason of the first rejected promise.
        
        2. Promise.any() 
           Array of promises as an input.Once a promise is fulfilled, 
            a single promise is returned and the promise is resolved 
        
        3. Promise.any
         as per name any  one promise is resolve then shows that output
         and if all rejected then show error

        4. Promise.race()
           Returns a Promise that resolves or rejects as soon as one of the promises 
             in the iterable resolves or rejects.


             if ther are 4 promises ==>
                1,2 resolved 
                 3 is rejected 
                 4 is resolved 
                 then promise.race() will give output of first two / or till rejected .
   
          5.Promise.allSettled(): used to handle multiple promises ,
          just like Promise.all, but it waits for all the promises to settle (either resolve or reject)

          Promise.allSettled() always returns array of objects with status key which denotes fulfilled or rejected
           output like ==>
 [{ status: 'fulfilled', value: 'Promise 1 resolved' },
  { status: 'rejected', reason: 'Promise 2 resolved' },
  { status: 'fulfilled', value: 'Promise 3 resolved' }]
    */

const pro1 = new Promise((resolve, reject) => {setTimeout(() => resolve("one"), 200);});

const pro2 = new Promise((resolve, reject) => {setTimeout(() => resolve("two"), 100);});

Promise.race([pro1, pro2])
  .then((response) => {
    console.log(response); //output: two
  })
  .catch((err) => {
    console.log(err);
  });

const pro3 = new Promise((resolve, reject) => {
  setTimeout(() => reject("rejected"), 300);});

const pro4 = new Promise((resolve, reject) => {
  setTimeout(() => resolve("four"), 400);});

Promise.race([pro3, pro4])
  .then((response) => {
    console.log(response);
  })
  .catch((err) => {
    console.log(err);
  }); //output: rejecte