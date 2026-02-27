//1.  toString()
let array1 =[1,2,3,4,5,6]
console.log(array1.toString()); 

//==> "1,2,3,4,5,6"  returns string with arry values with seperated commas

// 2. join() 
// return array as string 
let array2=["hello", "world"];

console.log(array2.join(' ')) //==> hello world
console.log(array2.join('-')) //==> hello-world



//3. pop()  
// removes last element & return removed element
let array3= ["a","b","c","d"]
console.log(array3.pop()) //===>  d

//4. push (item1,itme2, ...n)
//adds new element to end of array
//changes original array

let array4= ["a","b","c","d"];

console.log(array4.push("d"));    //==> gives length 5
console.log(array4);  //==> gives new array [ 'a', 'b', 'c', 'd', 'd' ]

//5. shift ()  
//removes first element form array & changes original array
let array5= ["a","b","c","d"];
console.log(array5.shift());  // ==> a removes first elemnt
console.log(array5);  // Output: ["b", "c", "d"]


//6. unsfhit ()
// adds element form array at start of array & return new array

let array6= ["a","b","c","d"];
console.log(array6.unshift("x"));  //==> length 5
console.log(array6);  //==>[ 'x', 'a', 'b', 'c', 'd' ]

//7. concat() joins two or more array
 let arr1=[1,2];
 let arr2=[3,4];
 let arr3=[5,6];
 let contarray= arr1.concat(arr2,arr3);
 console.log(contarray); // ==>[ 1, 2, 3, 4, 5, 6 ]


let array123 = ["foo", "bar"];
let array1234 = ["hello", "world"];

// Concatenate array1 and array2
let result = array123.concat(array1234);

console.log(result);  // Output: ["foo", "bar", "hello", "world"]
///////////////////////////////////////////////////////////////////////////////////////////

 //8. sort()
 // sort element of array in stings in alphabetical order / numberical order & changes original array

 let nums=[5,6,1,2,3,4];
 console.log(nums.sort()); //==>[ 1, 2, 3, 4, 5, 6 ]

 let str =["a","z","b","x","c","d"];
 console.log(str.sort()); //==> [ 'a', 'b', 'c', 'd', 'x', 'z' ]


 // 9. splice(index,count elements1,elements2)
 //adds or remove element for array & modify original array

 let array9= ["a","b","c","d"];
 console.log(array9.splice(1,2,"x")); //==>[ 'b', 'c' ]
 console.log(array9); //==>[ 'a', 'x', 'd' ]

 //10. slice (start,end)

 //used to get element from array with index staring from 0

 let numbers=[11,22,33,44,55,66,77];
 let slicearray=numbers.slice(2,4)
 console.log(slicearray); //==>[ 33, 44 ]

 //11. reverse()

// it reverse the order of element in array & changes array

let arrqy11=[ 1, 2, 3, 4, 5, 6 ]
console.log(arrqy11.reverse()); //==>[ 6, 5, 4, 3, 2, 1 ]

//12. isArray()
// ture / fales if element is present or not
let arrqy12=[ 1, 2, 3, 4, 5, 6 ]
console.log(Array.isArray(arrqy12)); //=>true


// 13.Array.from()
// arrayfrom method is used to convert object into seprate array

const strs="ajinkya";
console.log(Array.from(strs)); //==> ['a', 'j', 'i','n', 'k', 'y','a']

//14.  .table  gives vales in table format as index and value
const person={
    name:"ajinkuya",
    age:27,
    performance:"best programeers"
}
console.table(person);


// 15 toUppercase() converts the string to uppercase

var msg = "Good Morning";
var newStr = msg.toUpperCase(); //==>GOOD MORNING
console.log(newStr) 

//16 toLowercase()
// converts the string to lowercase
var newStr = msg.toLowerCase(); //==>good morning
console.log(newStr)
//17 replace ==> replaces a specified value with another value in given string.

var newStr = msg.replace("Morning","Afternoon");

// ==> Good Afternoon 

//18 trim() removes whitespace from both ends 

console.log(msg.trim());