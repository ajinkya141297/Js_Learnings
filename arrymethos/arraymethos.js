const items=[
    {name:'Bike', price:800},
    {name:'TV', price:500},
    {name:'Album', price:15},
    {name:'Book', price:5},
    {name:'Phone', price:500},
    {name:'Computer', price:1000},
    {name:'Keyboard', price:25},
    
]

const anexpensiveitems = items.some((items) => {
  return items.price <=100})
 //==> Album (15),Book (5),Keyboard (25)

console.log(anexpensiveitems); // ==> true

// item.price > 100: This will return true
//Otherwise, it will return false.



let numbers = [1, 2, 3, 4, 5];
//true if the element is found, and false otherwise
console.log(numbers.includes(3)); // true
console.log(numbers.includes(6)); // false


const cheapitems =items.filter(item =>item.price <=200);
console.log(cheapitems);