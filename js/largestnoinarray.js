

function findlargestNumber(arr){

    let largest =arr[0]; //initial zero

    for (let i =1;i<arr.length; i++){

        if(arr[i]> largest){
            largest =arr[i];
        }
    }
    return largest;
}

let array=[2,4,5,6,7,8,9];
console.log(findlargestNumber(array));




let numbers = [3, 5, 7, 2, 8, 1];
let largest = Math.max(...numbers);
console.log(largest); // Output: 8





function findLargestNumber(arr) {
    return arr.reduce((max, current) =>
         (current > max ? current : max)
    
    , arr[0]);
}

let numbers1 = [3, 5, 7, 2, 8, 1];
console.log(findLargestNumber(numbers1)); // Output: 8
