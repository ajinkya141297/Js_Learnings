

// Memoization is an optimize technique that can used to reduce 
// time-consuming calculation by saving previous fetched inputes into
//  caches and returing as result when need from it,
// if the same input occurs again, you return the stored result instead of recomputing it.
// Why use memoization?
// ==> 1. Makes expensive functions faster.
//     2. Avoids repeating heavy calculations
 

const calc=(num)=>{
let sum=0;
 for(let i=0; i<=num;i++){
    sum+= i;
 }
 return sum;
}
 // this is for geetting caln for upto 5 addition

const  memozie=(fun)=>{
   let cache={};
   return function(...arg){
    let num= arg[0];
    if(num in cache){
        console.log("caches")
        return cache[num];
    }else{
        console.log("calculationg first call")
      let result=  fun(num);
      cache[num]=result;
      return result;

    }
   }

}

const finalresult = memozie(calc);

console.time();
console.log(finalresult(5));
console.timeEnd();


console.time();
console.log(finalresult(5)); //==> 15
console.timeEnd();