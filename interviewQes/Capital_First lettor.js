
function CaptialFirstlettor(str){

    return  str.split('') //split string word
            .map(words => words.charAt(0).toUpperCase() + words.slice(1).toLowerCase())
                         //charAt(0).toUpperCase(): Converts the first character of the word to uppercase.
                         //slice(1).toLowerCase(): Converts the rest of the word to lowercase.

            .join(' '); // Join the words back into a  string
}
console.log(CaptialFirstlettor("hello world from javascript")); // "Hello World From Javascript"


function captiallwttorFirst(str){
    return str.split('') .map((fword)=>fword.charAt(0).toUpperCase() + fword.slice(1).toLowerCase())
     .join();
}
console.log(captiallwttorFirst("hwllo worls"));


function findSecondElement(arr) {
    if (arr.length >= 2) {
        return arr[1];  // Returns the second element
    } else {
        return null; // Handle case when the array has less than 2 elements
    }
}
const numbers = [1, 2, 3, 4, 5];
const secondElement = findSecondElement(numbers);
console.log("Second element:", secondElement); // // Output: Second element: 2