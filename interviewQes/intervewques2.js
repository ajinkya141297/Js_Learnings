// findin max no in array

numarr=[10,20,3,0,40,50,60]
let maximunNO=numarr[0];

numarr.forEach(num=>{
    if(num>maximunNO)
    {
         maximunNO=num }
})
console.log(maximunNO);


// second max number
let max=arr[0] 
let Secondmax=arr[1] 

arr.forEach(num=>{
    if(num>max){   
        Secondmax=max  
        max=num 
    }else if(num>Secondmax && num<max){ 
        Secondmax=num
    }
    
    
    
})
console.log(Secondmax)




function findMax(arr){
    if(arr.length ===0){
        return null;
    }
    let max= arr[0];
     for(let i=1; i<arr.length;i++){
        if(arr[i]>max){
            max=arr[i];
        }
     }
     return max;
}
const numbers = [10, 5, 25, 8, 15];
const maxNumber = findMax(numbers); //==>25







//Question 3: Can you write a function in JavaScript to merge two objects without overwriting existing properties? 

const obj1 = { name: "Bob", age: 25 };
const obj2 = { city: "Los Angeles", country: "USA" };

const mergedObject = { ...obj1, ...obj2 };
console.log(mergedObject);
  // ==> { name: 'Bob', age: 25, city: 'Los Angeles', country: 'USA' }


  //Question 4: Can you write a function in JavaScript to get the current date ?

  const today = new Date();
  
  const fulldate = today.toString();

   console.log(fulldate);  //==>  Wed Feb 26 2025 03:27:00 GMT+0000 
