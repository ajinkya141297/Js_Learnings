// let name = 
//     {first_name: "John",
//     last_name: "Doe"
// }

// let printname=function(){
//     console.log(this.first_name+" "+this.last_name);
// }

// let printMyname= printname.bind(name);
// printMyname();


function Writer(fname, lname){
   
    //A constructor with two parameters, fname and lname, is created.
   //Properties 
    this.firstName = fname;
    this.lastName = lname;
    //fname and lname are assigned to this.firstName and this.lastName, respectively.
    
    //Method(S)
    this.sayName = () => {
      let fullName = `${this.firstName} ${this.lastName}`;
  
      console.log(fullName);
    }
  }
  // The new keyword creates a new object instance, jsWriter.
  let jsWriter = new Writer('Akande', 'Olalekan Toheeb');
  
  //When the new keyword is used with Writer, it creates a new object with its own set of fname and lname properties. The jsWriter object is assigned to the result of calling the Writer constructor function with the new keyword and passing in the arguments Akande and Olalekan Toheeb.
  console.log(jsWriter);
  //The new object is logged into the console.
  jsWriter.sayName();










  
function createuser(username,age){
  this.username=username;
  this.age=age;
}

createuser.prototype.printuser=function(){
 console.log(`age is ${this.age}`);
}
const age1= new createuser("ajinkya",25);
const age2= new createuser("patil",28);

age1.printuser();
age2.printuser();


/*
here whats happened when new keyword is used 

1. new object created: new keyword creates new js object

2. prototype is linked: newly created object is linked with prototype properties i.es class/function

3.construction is call:
constructed  function is called and bound with newly created object 
js assume this newly created object 

4.new object is returned.

*/