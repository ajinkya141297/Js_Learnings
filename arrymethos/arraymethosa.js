



const myNums =[1,2,3,4,5,6,7,8,9,10]
 let newNum4 = myNums.filter( (item) => {
   return item >4;
   })  
 consloe.log (newNum4 );//==>[5, 6, 7, 8, 9, 10]

 const newNum=[];
 const newNum2=[];

 myNums.forEach( (item)=>{
    if (item >4) {
      newNum.push(item)
    }else {
      newNum2.push(item)} 
 })

console.log(newNum); //[5, 6, 7, 8, 9, 10]
console.log(newNum2);  //[1, 2, 3, 4] 



const books = [
    {title: "Book one",genre: "History",publish: "1998",edition: "2005"},
    {title: "Book two", genre: "Fiction",publish: "2000",edition: "2008" },
    {title: "Book three",genre: "Science",publish: "2005",edition: "2010"},
    {title: "Book four",genre: "Biography",publish: "2012", edition: "2015"},
    {title: "Book five",genre: "Fantasy",publish: "2010",edition: "2012" },
    { title: "Book six",genre: "Technology",publish: "2008",edition: "2013"},
    {title: "Book seven",genre: "Philosophy",publish: "2003",edition: "2009"},
    {title: "Book eight",genre: "Art",publish: "2015",edition: "2017"},
    {title: "Book nine",genre: "Psychology",publish: "2011",edition: "2014"},
    {title: "Book ten",genre: "History",publish: "2001",edition: "2006"}
  ];
  

  const userbooks1 = books.filter( (items)=>  { 
                                   return  items.genre ==="History"} )

    // ==> [{title: "Book one", genre: "History", publish: "1998", edition: "2005"},
    //      {title: "Book ten", genre: "History", publish: "2001", edition: "2006"}]


  const userbooks  =books.filter((items)=> {
                                  return items.publish >= 2000 && items.genre ==="History" })
  
 // ==> [  { title: 'Book ten', genre: 'History', publish: '2001', edition: '2006' }]
  
 

  const myNumbers =[1,2,3,4,5,6,7,8,9,10];

 const tax =myNumbers.map( (num)=> {return num *10})   // here array will be [10,20,30..]
                     .map((num)=> {return num +1})     // added +1 to mapded fist  [11,21,31..]
                    .filter((num) => num>=50); 
  console.log(tax); //[51, 61, 71, 81, 91, 101]
  


  const myNumbers1 =[1,2,3,4,5,6,7,8,9,10];
 //const  myNums= myNumbers.reduce(function(acc,currentvalue){ 
  //              return acc+currentvalue},0);
const  myNums2= myNumbers1.reduce((acc,currentvalue) => {
                                return acc+currentvalue},0)
                                
console.log(myNums2);  // ==>55


const ShoppingCart=[
    {itemName:"Js Course", price:2999},
    {itemName:"React Course", price:3999},
    {itemName:"Angular Course", price:3999},
    {itemName:"pyton Course", price:2199}, 
    {itemName:"Mobile Dev Course", price:5999}
]



const total =ShoppingCart.reduce((acc,curentval) => {
                     return acc+ curentval.price} ,0)
console.log(total);  // ==> 19195

// using for each method
var totalprice= 0;
ShoppingCart.forEach((num)=> {
    totalprice +=num.price
})
console.log(totalprice);  //==> 19195

                    
const pricestotal =
 ShoppingCart.map((itemss)=> itemss.price);
console.log(pricestotal); //// 19195



/// factroal 
var totall = 1;
for (var num = 5; num > 1; num--) {
    total = total * num;
}
console.log(totall); // 120

let totals = 1;
for (let num = 1; num <= 5; num++) {
    total *= num;
    // total =total * num;
}
console.log(totals); // 120

// Q Print 1 to 10 numbers in reverse order
 let num = 10;
while (num >= 1) {
    console.log(num);
    num--;
}
 

//
for (let num = 10; num >= 1; num--) {
    console.log(num);
}