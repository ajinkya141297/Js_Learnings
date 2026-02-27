
// chain of functions
//Currying is JavaScript  function that takes multiple arguments is transformed into single argument
//  into a series of functions in to  single argument

//Currying helps you avoid passing the same variable multiple times
// Currying is a concept where a function is returns a new function with argument. 
//We can chaining multiple functions parameters together to perform more complex operations.
//currying converts a function with several arguments into a series of functions, each of which takes one argument.



function CurryingAdd(x){
    return function(y){
        return function(z){
            return x + y + z
        }
    }
}

console.log(CurryingAdd(5)(6)(7))

//exp arraow function 
 let CurryAdd = x=> y=> z => x+y+z;
 

// Currying a function that takes infinite arguments

// when repetative task is to done then it is used solve in more effective way we use currying.
// currying breaks down a function that takes multiple parameters into a chain of functions that each take one parameter.

function sum(num1){
    return function(num2){
        if(!num2){
            return num1;
        }
        return sum(num1 +num2)
    }
}
console.log(sum (1)(2)(3)(4)())  // 10























function multiply (a){
    return function(b){
        return function (c){
        return a*b*c}

    }
} 
console.log(multiply(5)(6)(7));



// regular function

// function makeBurger(bun,pattey,topping){
//     return `Your Burgar has : ${bun} bun ${pattey} pattey and ${pattey} topping.`;
// }
// const myBurger =makeBurger("Seasme","Mix Veg","Cheese");
// console.log(myBurger);   //Your Burgar has : seasme bun Mix Veg pattey and Cheese topping.
/*




function makeBurgerHaving(bun){
    return function(patty){
        return function(topping){
            return `your burger has: ${bun} bun,${patty} pattey and ${topping} topping.`
        };
    };
}

const yourChoiseBun= makeBurgerHaving("Seasme");
const yourChoisePatty= yourChoiseBun("Mix Veg");
const yourChoiseTopping= yourChoisePatty("Chesse");

console.log(yourChoiseTopping);
*/
// arrow function 
const  curriedArrowFunction = (bun) => (patty) => (topping) =>
    `Your burger has: ${bun} bun, ${patty} patty, and ${topping} topping`

const myArrowFunction = curriedArrowFunction("Sesame")("Mix Veg")("Cheese")
console.log(myArrowFunction);



//discounted calulator

// function CreatedDiscountCalulator(discount){
//     return function (price){
//         return price *(1 -discount);
//     };
// }

// const regularDiscunt= CreatedDiscountCalulator(0.10);
// const primeMembers= CreatedDiscountCalulator(0.20);


// console.log(regularDiscunt(100) + " as yur are regular memeber so discount is 10%, Buy prime membership to get 20% discount.");
// console.log(primeMembers(100) +" you are prime Memeber so differance is 20%");

//regular function
// function calculateDiscount(customeType, price){
//     if(customeType === "regular"){
//         return price *(1- 0.10);           // 10% discount
//     }else if (customeType === "premiummember"){
//         return price *(1- 0.20);            //20% disount

//     }      
// }
// console.log(calculateDiscount("regular",100));
// console.log(calculateDiscount("premiummember",100));



























