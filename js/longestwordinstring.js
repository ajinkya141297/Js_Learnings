
 function findLongestWord(str) {
    let words = str.split(" ");
    let longestWord = ""; 56
   
    for (let i = 0; i < words.length; i++) {
        if (words[i].length > longestWord.length) {
            longestWord = words[i];
        }
    }
    return longestWord;
}

// Example usage:
let sentences= "The quick brown fox jumps over the lazy dog";
console.log(findLongestWord(sentences)); // Output: "jumps"

function findLongestWord(str) {
                                          // Split the string into an array of words
    const words = str.split(' ');          // Split the string into words 
    
    // Use reduce to find the longest word
    const longestWord = words.reduce((current ,longest) => {
        return longest.length >current .length ? longest : current;
    }, '');

    return longestWord;
}

// Example usage
const sentence = "The quick brown fox jumped over the lazy dog";
const longest = findLongestWord(sentence);
console.log(longest);  // Output: "jumped"



//////


function  findlongestword(str){
    const words=str.split(' ');
     
     let longestWord ='';
 
     for(let word of words){
         if(word.length > longestWord.length){
             longestWord = word;
         }
     }
     return longestWord;
 }
 
  let longests = "The quick brown fox jumped over the lazy dog";
 console.log(findlongestword( longests));




