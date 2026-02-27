
// Array   ==>
// string   ==>  object ==> null
// function ==>


// function multipleby5(num){
//     return num *5;
// }
// console.log(multipleby5(5));
// console.log(multipleby5(10));

// multipleby5.power=2

// console.log(multipleby5.power);
// console.log(multipleby5.prototype);



// createuser.prototype.increment=function(){
//     this.age++;
// }


/** 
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
*/

/*
here whats happened when new keyword is used 

1. new object created: new keyword creates new js object

2. prototype is linked: newly created object is linked with prototype properties i.es class/function

3.construction is call:
constructed  function is called and bound with newly created object 
js assume this newly created object 

4.new object is returned.

*/






//prototype is method  in js where object inherits from one other object
Object.prototype.myStydent = " this is prototype";
// student.myStydent   this will gives output ====>
/// ' this is prototype'

///here prototype can inheret to mystudent to student.

let users= {
    getfullName : function(){
        return this.name +" "+this.lastName
    },
    getAge: function(){
        let age=new Date().getFullYear() - this.birth;
        return age;
    }
}

let student={
    name:"ajinkya",
    lastname:"patil",
    birth:1999,
   // getAge:users.getAge,
}

let teacher={
    name:"patil",
    lastname:"patilpatilpatil",
    birth:2000,
   // getAge:users.getAge,
}

// When we use prototype it will show that properties when it called
// but when   getAge:users.getAge,  at this all data is called when executed 
student.__proto__=users;
teacher.__proto__=users;


console.log(student.getAge());
console.log(teacher.getAge());






let arr=["akinkya","ajit"]
let objects={
    name: "ajinky",
    city:"kolhapur",
    getInfo: function(){
        console.log(
            this.name +" from "+this.city);
    }
};

let object2={
    name: "ajinkyaaa",}

    object2._proto_= objects;
/**
 * prototype :
 *  whenevre we create any object js engine  apply hidden properties to it,& attached to it.
 * 
 * this is how we acccess all hidden prototypes 
 * in above ex. we have arr, we can access all properties as 
 *   
 *      arr._proto_.   (list comes here)==> concat, find,map,push....
 *  arr._proto_. is same as Array.prototype
 * 
 */

/**
 * arr._proto_._proto_.
 * is Object.prototype 
 */

/**
 * object  ._proto_._proto_._proto_.
 * will get null
 */

/**
 * Prototypal Inheritance is object2 
 * can access properties of object.protype
 */




//Prototypal Inheritance
Function.prototype.myprototype= function(){
    console.log("hello ")
}

function fun1(){
}
function fun2(){
}
// here myprototype method have access to all members
/**
 * fun1.__proto__.myprototype()
 hello 

fun1.myprototype()
hello

fun2.myprototype()
 hello 
 */