/**
 * what is iterative pattern ?
 * generator function
 * yeild
 * 
 * 
 * Generator functions provide a powerful alternative:
 *  they allow you to define an iterative algorithm by writing a single function.
 * 
 * *********A generator in JavaScript is a special kind of function that can be paused and resumed.
 * 
 * 
 *
 *  yield Keyword: This keyword is used to pause the function and return a value
 *         next(): Used to resume the generator.


 * 
 * whose execution is not continuous. 
 * Generator functions are written using the function* syntax.
 * 
 *  a value is consumed by calling the generator's next method, the Generator function executes
 *    until it encounters the yield keyword.
 * 
 */


//Iterators
//provides mechanism for for...of loops method
//defines a sequence and potentially a return value upon its termination

function* generateNumbers() {
    yield 1;
    yield 2;
    yield 3;
  }
  
  for (let num of generateNumbers()) {
    console.log(num); // 1, 2, 3
  }
  
/**
 *  yield Keyword: This keyword is used to pause the function and return a value
 */

// actual use of generator is infinite loop 
 // ==> in if we use infinte loop it freezs machine.
 // to that we can able to use generator  here it genrete one step at the  time using keyword yield
// function* counteven(){
//     yield 2;
//     yield 4
//     yield 6;
//     yield 8;
//     yield 10;
//     yield 12;

// }
// const even =counteven();
// for (const val of even){
//     console.log(val); 
 
// }



function* countUpTo(max){
    let count=1;
    while(count <= max){
        yield count;
        count++;
    }
}


const counter =countUpTo(5);

console.log(counter.next().value); //1
console.log(counter.next().value);  //2
console.log(counter.next().value);  //3
console.log(counter.next().value); //4
console.log(counter.next().value); // 5
 // after this max is matched so no mare function called




function* generateArray(array){
    for  (let i=0; i<array.length;i++){
     yield array[i];
    }   
}

const arrayObject=generateArray([1,2,3]);
console.log(arraobj.next()); // { value: 1, done: false }
console.log(arraobj.next()); // { value: 2, done: false }
console.log(arraobj.next()); // { value: 3, done: false }
console.log(arraobj.next()); // { value: undefined, done: true }


console.log(arrayObject.next(100));  //passing values to first is not consider because it comming from generator only 
console.log(arrayObject.next(2));      //value :2

//console.log(arrayObject.throw(new Error("throw error")));   //throw error toget errors

console.log(arrayObject.return(10));  //value :10 return allows us to exit form iteratiom from generators






/** 
function * makerIteration(start,end)
{
    for(let i=start;i<= end;i++){
        yield i; 
    }
      
}

let btn= document.getElementById("next_count");

const steps=makerIteration(1,20);

btn.addEventListener("click", ()=>{
    btn.innerText =steps.next.value;
})

*/