
/**
 * !.what is asysc?==>
 * In JavaScript, 
 * async and await are keywords used to create asynchronous function, specifically promises. 
 * 
 
/**
 * async and await are used in combo to create promise
 * 
 * await is  only used inside async function
 
 * always retrun promises, if not returing promises it will automaticlly 
   goes into js engine and return  promise 
 * any case it will return promise.
 

/**
 * what should we used async await vs promise.then/ .catch?
 * async/await allows asynchronous manner and makses eaiser to read and understand 
 * for error handling try...catch with await iss used
 * 
 * asyns and await is we can say new way of writing promises like .then .catch  
 * 
 * in case of then..catch  it is more fine way to follows asynchronous flow ot code
 * async/await is preferred for new codebases due to its readability and simplicity
 *  
 * It pauses the execution of the code until the promise resolves or rejects. 
*/


// ES5 (Callback)
// fetchData(function(data) {
//     console.log(data);
// });


  //Normal fetch function
   //  fetch()
   // .then(res=> res.json())
   // .then(res=> console.log())
  
    //fetch()==> respones object ==> readable stream in json ==>Response.json()
    //.json() is promise which gives data json value
    

// ES6 (Promise)
//fetchData()
// .then(data => console.log(data))
// .catch(error => console.error(error));


const Promise =new Promise((resolve,reject) =>{
    setTimeout(()=>{
    resolve("promise resolved values are here!!");
},1000);
});

async function handlePromise() {
    console.log("hello");        //print first 
const val = await Promise;       // await here waith till setTiomeout 
console.log(val);
}
handlePromise();

// here  console.log("hello"); will print first 
// then  await will wait till setTiomeout then it will print values.



/// real application uses for featch 
const API_URL="https://api.github.com/users/akshaymarch7";
//const api_url for geting hhtps 
async function handlePromise() {
 try {
  const data = await fetch(API_URL);
  //data const to get data from http
    const jsonValues = await data.json();
//const jsonVale for getting into json format 
    console.log(jsonValues);
    }
     catch(err){
      console.log(err);
     }


    }
handlePromise();



