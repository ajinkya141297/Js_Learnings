/*
// reverse string 
function reverseString(str) {
  let result= str.split("").reverse() .join("");       // ["h", "e", "l", "l", "o"]
                                                     //  ["o", "l", "l", "e", "h"]
                                                     //   "olleh"
  console.log(result);
}
reverseString("hello");




reverseString =(str) => {
  let result=  str.split("").reverse().join("");
  console.log(result);  //   "olleh"
  
}
reverseString("hello");


function reverseString1(str){
  var newstring= "";
  for (var i =str.length-1; i>=0;i--){
    newstring += str[i]
  }
  console.log(newstring);

}
reverseString1("hello1");                   //1olleh

*/

// reverseString =[1,2,3,4,5];
// const reverseStringItems = reverseString.toReversed();
// console.log(reverseStringItems);  //[5, 4, 3, 2, 1]

// const values = [1, 10, 21, 2,50,4.56];

// const sortedValue= values.toSorted( (a,b) => a-b);
// console.log(sortedValue); // toSorted used for ascending order sort [1, 2, 4.56, 10, 21, 50]


const data = [
  { name: 'madan', age: '12' },
  { name: 'man', age: '13' },
  { name: 'dan', age: '14' },
  { name: 'dam', age: '11' },
  { name: 'ram', age: '17' },
  { name: 'ajinkya', age: '28' },
  { name: 'xyz', age: '17' },
]

// data.sort( function(a,b){
//  if(a.name.toLocaleLowerCase() < b.name.toLocaleLowerCase())
// return -1;
//  if(a.name.toLocaleLowerCase() > b.name.toLocaleLowerCase()
// )
//   return 1 ;
// });

// console.log(data);

const array = [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

function checkPrimeNo(num){
  for(let i=2; i<num;i++){
    if(num % i===0){
      return false}
  }

  return num>1;
}
console.log(array.filter(checkPrimeNo));



function reverseString(str) {
  if (str === "")
    return "";
  else
    return reverseString(str.substr(1)) + str.charAt(0);
} 
console.log(reverseString("hello")); //==> olleh