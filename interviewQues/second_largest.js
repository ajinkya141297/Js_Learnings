function secondLargest(arr){
    
    const unique=[...new Set(arr)]; // removes dublicatesds form array
    unique.sort((a,b)=>b-a);
    return unique[1]

}


console.log(secondLargest([10, 5, 8, 20, 15])); //>15