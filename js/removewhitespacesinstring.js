let str = "  Hello  World  ";
//let result = str.replace(/\s+/g, ''); // Remove all white spaces
//console.log(result); // Output: "HelloWorld"


let trim= str.split(/\s+/).join('');
console.log(trim);