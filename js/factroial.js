

function factorial(num){
   if (num < 0) 
      
      return  "no factroial for negative no";
   
   let result = 1;

   for(let i=1; i<= num ;i++){
    result *=i;
   }
   return result;
}

console.log(factorial(5));