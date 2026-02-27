
let name={
    firstname:"ajinkya",
    lastname:"patil",
}

 function prinfullName( hometown,state){
    console.log(this.firstname + " "+ this.lastname + " from " +hometown + " "+ state);
}
prinfullName.call(name ,"delhi"); //ajinkya patil

let name2={
    firstname:"ajinkya2",
    lastname:"patil2",
}

//function borrowing 

prinfullName.call(name2,"mumbai") 
// Output: ajinkya2 patil2 from mumbai
// call used to pass individual element

prinfullName.apply(name2,["mumbai" ,"maharashtra"]);
// Output: ajinkya2 patil2 from mumbai, maharashtra
//apply is used to pass array of element

// bind
// same is call but return some function which will invoke later 

let printmyname =prinfullName.bind(name2,"mumbai" ,"maharashtra");

console.log(printmyname);
// Output: [Function: bound printFullName]

//call(), apply(), and bind() are methods available on all functions,
//  and they are used to control the value of this within a function
 
//                    call                                apply                 bind
// Invocation==>	Invokes the function 	  Invokes the function 	        Returns a new function,
//                   immediately.               immediately.                does not invoke immediately.

// Arguments==> 	Arguments are passed      Arguments are passed       Arguments are passed individually,or set
//                   individually.              an array. []                    

//Return Value ==>  return funtn has call     return funtn has apply     Returns a new function.
 //                 value  as result          value as result  