const arr = [1, 2, 3, 2, 1, 4];
const uniqueArr = [];

for (let i = 0; i < arr.length; i++) {
  if (!uniqueArr.includes(arr[i])) {
    uniqueArr.push(arr[i]);
  }
}

console.log(uniqueArr); // Output: [1, 2, 3, 4]













function removeDuplicate(array) {
    const uniqueElement = [];  // empty array to store unique elements

    const duplicatesCount = {}; // object to store the count of duplicate elements

    for (let i = 0; i < array.length; i++) {
        // Check if the element is not undefined and not already in uniqueElement
        if ( uniqueElement.indexOf(array[i]) === -1) {
            uniqueElement.push(array[i]);
        }
        else {
            // If the element is already in uniqueElement, increase the count
            duplicatesCount[array[i]] = (duplicatesCount[array[i]] || 0) + 1;
        }
    }
    
   return {
        uniqueElements: uniqueElement,
        duplicatesCount: duplicatesCount
    };
   
    
}

let arra = [1, 2, 3, 4, 4, 5, 6, 6, 7, 8, 9, 9];
console.log(removeDuplicate(arra));

// {
//     uniqueElements: [1, 2, 3, 4, 5, 6, 7, 8, 9],

//       duplicatesCount: { '4': 1, '6': 1, '9': 1 }
//     }











// method 2nd
const uniqueArray =[...new Set(arr)];
console.log(uniqueArray);

//true false

function name(nums){
    return nums.length === new Set (nums).size;
}
console.log(name(arr)) // ==> gives true false










///
const numbers = [1, 2, 3, 2, 4, 4, 5, 6];
const uniqueNumbers = [...new Set(numbers)];
console.log(uniqueNumbers); // [1, 2, 3, 4, 5, 6]

const uniqueNumbers2 = Array.from(new Set(numbers));
console.log(uniqueNumbers2); // [1, 2, 3, 4, 5, 6]


////
const numbers1 = [1, 2, 3, 2, 4, 4, 5, 6];
const uniqueNumbers11 = numbers1.reduce((acc, curr) => {
    if (!acc.includes(curr)) acc.push(curr);
    return acc;
  }, []);
  console.log(uniqueNumbers11); // [1, 2, 3, 4, 5, 6]
  