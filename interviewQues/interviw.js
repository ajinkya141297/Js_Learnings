
//Q. remove dublicate element form array
const arr = [1, 2, 3, 4, 5, "banana", 6, 4, 5, 8, "banana"];

const uniqueElements = arr.filter((element, index) => {
  return arr.indexOf(element) === index;
});

console.log(uniqueElements);  // ==> [ 1, 2, 3, 4, 5, 'banana', 6, 8 ]


//Q2. remove dublicate element form array
let arry = [1, 2, 3, 4, 5, 6, 7, 5, 4, 6, 3, 2, 1, 8, 9];

const duplicatearrayremoved = [...new Set(arry)];
console.log(duplicatearrayremoved);  
// ==> [1, 2, 3, 4, 5, 6, 7, 8, 9]


// new Set(arry): A Set is a built-in JavaScript object that stores only unique values.
//  When you pass an array to a Set, it automatically removes duplicates.

//let arry = [1, 2, 3, 4, 5, 6, 7, 5, 4, 6, 3, 2, 1, 8, 9];

//Q .
const duplicateArrayRemoved = arry.reduce((acc, currentValue) => {
  if (!acc.includes(currentValue)) {
      acc.push(currentValue);  // Add the value if it's not already in the accumulator
  }
  return acc;
}, []);

console.log(duplicateArrayRemoved);


//====================================================================

let arry = [1, 2, 3, 4, 5, 6, 7, 5, 4, 6, 3, 2, 1, 8, 9];

let duplicateArrayRemoved = []; //empty array

for (let i = 0; i < arry.length; i++) {
    
    if (!duplicateArrayRemoved.includes(arry[i])) {
        duplicateArrayRemoved.push(arry[i]);
    }
}

console.log(duplicateArrayRemoved);
