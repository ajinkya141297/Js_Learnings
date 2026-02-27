function maximum(arr){
    let max=[0];

    for(let i=1; i<=arr.length;i++){
        if(arr[i]>max){
            max=arr[i]
        }
    }
    return max;
}

function minimum(arr){
    let min=[0];

    for(let i=1;i<=arr.length;i++){
        if(arr[i]<min){
            min=arr[i]
        }
    }
    return min;
}

const number= [3,4,5,6,7,8,9];
console.log("max no: " + maximum(number));
console.log("min no: " + minimum(number));