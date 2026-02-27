//   copy means initiate a new variable with the same value

// 
//  A shallow copy
// ---------------------------------------  
//   means that the top-level properties of an object or array are copied,
//   but nested objects or arrays (i.e., objects/arrays within objects) are not copied deeply.
//   A shallow copy means that certain (sub-)values are cpoied

//The changes made in the copied object also reflect the original object.
  
//   eg... 
  
  const originalarray = {
  name: "ajinkya",
  details: {
    age: 27,
    city: "kolhapur"}
};

const shallowCopy = { ...originalarray };  // Shallow copy  using  ---Using the Spread Operator 
     // const shallowCopy = Object.assign({}, original);  //---Using Object.assign():


shallowCopy.details.city = "Pune";  // Modify the nested object in the shallow copy

console.log(originalarray.details.city);   //Pune  Original object is also affected
  
  
  
  

  
// ------------------
// Deep Copy:
// A deep copy creates a complete new object or array and copies all values, 
// including nested objects or arrays.

//  means that the original structure and the copied structure are entirely independent of each other.
  
//   ex....
  
  const original = {
  name: "ajinkya",
  details: {
    age: 27,
    city: "kolhapur"
  }
};

// deepcopy
  const deepCopy = JSON.parse(JSON.stringify(original)); ///old meythod 

/// this method having some problems with
// dates , or copying function within function object


  const deepCopy1 = structuredClone(original);
  //const deepCopy2=   _.cloneDeep(original);
 

// Modify the nested object in the deepCopy copy
deepCopy.details.city = "Pune";

// Original object is also affected
console.log(original.details.city);   //kolhapur


console.log(deepCopy.details.city);   //pune  deep coped object









// 🚩  problem with   JSON.stringify
const calendarEvent = {
  title: "Builder.io Conf",
  date: new Date(123),
  attendees: ["Steve"]
}

// 🚩 JSON.stringify converted the `date` to a string
 // the JavaScript function JSON.stringify() to convert  datatype into a string. 
 //JavaScript function JSON.parse() to convert text into a JavaScript object:
const problematicCopy = JSON.parse(JSON.stringify(calendarEvent))

/* here output is as 
{
  title: "Builder.io Conf",
  date: "1970-01-01T00:00:00.123Z"
  attendees: ["Steve"]
}

 *  date is supposed to be a Date object, not a string.
 * This happened because JSON.stringify can only handle basic objects, arrays, and primitives
 * Dates are converted to a string.
 * 
 */ 
 // function within object 
  // const original = {
  //   name: 'John',
  //   greet: function() { console.log('Hello!'); }
  // };
  
  // const deepCopy = JSON.parse(JSON.stringify(original));
  // deepCopy.greet();  // This will throw an error as 'greet' is lost.

// 🚩  problem with .cloneDeep
/*
 it takes more space 
*/