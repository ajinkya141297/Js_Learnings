const arr=[5,1,3,2,6];

// function double(x){
//     return x*3 ;
// }
// const output =arr.map(double);
// console.log(output);  

//binary
//  function dddd(x){
//     return x.toString(2);
// }
// const output2 =arr.map(dddd);
// console.log(output2)

/*
//find odd even
const evenno=arr.filter((x)=> x%2 ===0);
console.log(evenno);

const oddno=arr.filter((x)=> x%2  !=0);
console.log(oddno);

*/

/*
//reduce
function findsum(arr){
    let max= 0;
    for(let i=0;i<arr.length;i++){
       // max=max+arr[i];  sum of all no 
        
        if(arr[i] >max){   //for max no find in array
             max =arr[i];
        }
    
    }
    return max;
}
console.log(findsum(arr));


const output=arr.reduce(function(acc,current){
      return acc=acc+current;
},0);
console.log(output);  //sum of all no


const maxOutput=arr.reduce(function(max,curr){
  if(curr >max){
    max=curr
  } return max;
    },0);

    console.log(maxOutput);
    */
    user = [
        {first_name: "John", last_name: "Doe", age: 28},
        {first_name: "Emily", last_name: "Smith", age: 34},
        {first_name: "Michael", last_name: "Johnson", age: 34},
        {first_name: "Sarah", last_name: "Williams", age: 23}
    ];

// //list of full name

// const output =user.map((x)=> x.first_name + " " +x.last_name);
// console.log(output);


// const output2 =user.reduce(function(acc,curr){
//     if(acc[curr.age]){
//         acc[curr.age]= ++acc[curr.age];
//     }else{
//         acc[curr.age]=1
//     }return acc;
// },
// {});
// console.log(output2);
const output2 =user.filter((x)=> x.age >30)
                   .map((x)=> x.first_name);
console.log(output2)