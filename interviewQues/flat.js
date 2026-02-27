
const multiArray=[3,5,[4,5],6,7,[8,9]]
console.log(multiArray.flat()); //==> [3, 5, 4, 5,6, 7, 8, 9]

const flatternArray=multiArray.reduce((acc,value)=>{
    return acc.concat(value);
},[])
console.log(flatternArray);


// print no 1-1000 withouloop

function count(start,end){
    console.log(start);
    if(start<end){
        count(start+1,end)
    }
}

count(1,100);