

function flattenArray(arr){
    return  arr.reduce((current,value)=>
        Array.isArray(value) ? current.concat(flattenArray(value)): current.concat(value)
    ,[]
)
}
console.log(flattenArray([1, [2, [3, 4]]])); // [1,2,3,4]


// best method 
const flat2 = flat(Infinity);
console.log(flat2);

//===================================================
const nesteded = [1, [2, [3, [4, 5]], 6], 7];
const flattened = nesteded.flat();
const flatAll = arr.flat(Infinity);  // (infinite levels)
console.log(flattened); // Output: [1, 2, 3, 4, 5, 6, 7]

 //////////======== Recursion
function flatten(arr) {
  let result = [];
  for (let item of arr) {
    if (Array.isArray(item)) {
      result = result.concat(flatten(item));
    } else {
      result.push(item);
    }
  }
  return result;
}

console.log(flatten([1, [2, [3, 4]]])); // [1,2,3,4]
