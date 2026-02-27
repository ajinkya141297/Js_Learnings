// Q1: Reverse a String
function reverseString(str) {
    return str.split('').reverse().join('');
} 
console.log(reverseString("hello")); // Output: "olleh"

//  2. Find the Largest Number in an Array
function findLargestNumber(arr) {
    return Math.max(...arr);
}

console.log(findLargestNumber([3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5])); // Output: 9

const arr = [10, 25, 3, 99, 4];
let max=arr[0];
for(let i=1; i < arr.length; i++){
    if(arr[i] >max){
        max=arr[i]
    }
}
console.log(max)

// 3. Check if a String is a Palindrome

function isPalindrome(str) {
    const cleanedStr = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleanedStr === cleanedStr.split('').reverse().join('');
}

console.log(isPalindrome("madam")); // Output: true
console.log(isPalindrome("hello")); // Output: false


// 4. Fibonacci Sequence 
function fibonacci(n) {
    if (n <= 1){
          return n;}
        
    return fibonacci(n - 1) + fibonacci(n - 2);
}
console.log(fibonacci(5)); // Output: 5 (0, 1, 1, 2, 3, 5)

// 6. Sum of All Numbers in an Array
function sumOfArray(arr) {
    return arr.reduce((acc, num) => acc + num, 0);
}

console.log(sumOfArray([1, 2, 3, 4])); // Output: 10


//9. Deep Clone an Object 
function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

const original = { a: 1, b: { c: 2 }};
const clone = deepClone(original);
console.log(clone.b.c); // Output: 2

// 10. incudes no in two array 

function arrayIntersection(arr1, arr2) {
    return arr1.filter(item => arr2.includes(item));
}

console.log(arrayIntersection([1, 2, 3, 4], [3, 4, 5, 6])); // Output: [3, 4]
