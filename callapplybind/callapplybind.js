 
 /// call ,apply, bind is js method wrt to this element  in js how function is called.
 
  // all thiis are function browing 
  // this are used to perfom multiple operation
  //  over same function so de decided to called by using this
  //  value of function 


 let userDetails={
    name:"ajinkya Patil",
    Age:26,
    Designation:"Software Engineer",}

let userDetails2 ={
    name:"Ajinkya Patil",
    Age:25,
    Designation:"Software Engineer"}

  let  PrintDetails = function(state,country){
      console.log(this.name +" ", this.Age + " ",this.Designation+ " "+ state + " "+country);
      }


/// call and apply execute the function immediately

  //call function   ==> takes arguments individually (pass arguments one by one)
  PrintDetails.call(userDetails); 

   PrintDetails.call(userDetails2,"Delhi","India"); 

 //apply function ==> takes arguments as array  (passed as an array.)
  PrintDetails.apply(userDetails2,["Delhi","India"]); 

  //bind

  let newfun= PrintDetails.bind(userDetails2,["Delhi","India"]); 
newfun();


let name={
  firstname :"akshay",
  lastname: "patil",
   
}
printfulName = function( hometown,state){
  console.log(this.firstname + " "+ this.lastname +" from " +hometown+ " "+ state);
}

let name2={
  firstname :"sachin",
  lastname: "tendulkar",
}

//function brrowing
//in call method we will pass argument as individual 
// call(): Invokes the function with a specific {this } value and individual arguments is passed
printfulName.call(name2,"mumbai","mahaeashtra");  //==> sachin tendulkar from mumbai maharshtra


//in apply menthod is is similar to call but we can call secondery elements as an array
// Similar to call(), apply() passes the arguments as an array (or array-like object).

printfulName.apply(name2,["mumbai","maharshtra"]); //=> sachin tendulkar from mumbai maharshtra



//Key Difference between call() and apply():
// call(): Pass arguments individually.
// apply(): Pass arguments as an array.

//bind

//bind is similar to call but it bind, 

//The bind() method creates a new function that, when invoked, has its this values
// it directly not invoke method but gives copy of exaclty same method which can use latter
//it create copy of that function
let printfullname= printfulName.bind(name2, "nagpur", "maharashtra");
printfullname();
//==>// Output: sachin tendulkar from nagpur maharashtra
//******************************************************************************************************************************* */



const person1={
  firstName: 'John',
  lastName: 'Doe',
  fullName: function(){
    console.log(this.firstName + ''+ this.lastName);
  }
}
const person2={
  firstName: 'Jane',
  lastName: 'Smith'
}
// Borrowing fullName method from person1
person1.fullName.call(person2); //==>Outputs: Jane Smith
person1.fullName.apply(person2); //==>Outputs: Jane Smith

//Here, person1.fullName.bind(person2) creates a new function boundFullName 
// ./, that, when invoked, uses person2 as its this context.
const FullNameTogether= person1.fullName.bind(person2);
FullNameTogether();

//===============================================================================================================================

const person11 = {
  firstName: 'John',
  lastName: 'Doe',
  fullName: function(city, country) {
    console.log(this.firstName + ' ' + this.lastName + ' from ' + city + ', ' + country);
  }
};

const person22 = {
  firstName: 'Jane',
  lastName: 'Smith'
};


//// Borrowing fullName method from person1
person11.fullName.call(person22, 'New York', 'USA'); // Outputs: Jane Smith from New York, USA

// Borrowing fullName method from person1  ['New York', 'USA']  passes the arguments as an array.
person11.fullName.apply(person22, ['New York', 'USA']); // Outputs: Jane Smith from New York, USA

// Creating a new function boundFullName
const boundFullName = person11.fullName.bind(person22, 'Los Angeles', 'USA');
boundFullName(); // Outputs: Jane Smith from Los Angeles, USA