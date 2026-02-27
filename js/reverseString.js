//Q. write function to reverse string

function reverseString(str){
    return str.split("").reverse().join("");
}
//console.log(reverseString("ajinkya"));

// isPalindrome check

function ispalndrome(string){
    const reversedstr = string.split('').reverse().join("");
    return string === reversedstr; //true / false
}
// console.log(ispalndrome("racecar"));






function reversestrings(str){
    let reversed="";  // empty string to hold final value
         //i = str.length - 1: The loop starts from the last index of the string

         //i >= 0: The loop runs until i reaches 0
         //i-- iteration 
    for(i= str.length -1 ; i>=0; i--){ 
        reversed += str[i];  //adds current value
    }
    return reversed
}
//
console.log(reversestrings("ajinkya"));