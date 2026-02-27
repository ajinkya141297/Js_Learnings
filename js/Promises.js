
const promise =new Promise((resolve,reject)=>{
    let success =true;
    if(success){
        resolve("operation Successed");
    }else{
        reject("Operation failed")
    }
});
      //.then() handles the success case.
promise.then((result)=>{
    console.log(result); // Output: Operation succeeded
})
//.catch() handles the failure case.
   .catch((error)=>{console.log(error)

   });