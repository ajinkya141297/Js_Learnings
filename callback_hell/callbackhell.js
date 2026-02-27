//Callback Hell, refers to the situation where callbacks Continusly calls back on each other 
//  making harder to code read maintain and also debug

// (i.e., functions passed as arguments to other functions) are nested function inside each other.


// to avoid callback hell we can use
// async/wait 
//promises,all()

function step1(callback){
  setTimeout(()=>{
    console.log("step 1");
    callback();
  },1000);
}

function step2(callback){
    setTimeout(()=>{
      console.log("step 2");
      callback();
    },1000);
  }

  function step3(callback){
    setTimeout(()=>{
      console.log("step 3");
      callback();
    },1000);
  }
  

  function steps4(callback){
    setTimeout(()=>{
        console.log("hekllo");
        callback();
    },1000)
  }



  step1(()=>{
    step2(()=>{
        step3(()=>{
            steps4(()=>{
                console.log("all steps of callbak complted");
            })
        })
    })
  })

//output
// step1
// step2
// step3
// all steps are executed



//Each step in the process (step1, step2, step3, step4) depends on the previous step to be completed before the next one begins.

// to avoid callback hell we can use
// async/wait 
//promises,all()


  function step1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("step 1");
      resolve();
    }, 1000);
  });
}
 function step2() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("step2");
      resolve();
    }, 1000);
  });
}

function step3() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("step3");
      resolve();
    }, 1000);
  });
}

function step4() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("step4");
      resolve();
    }, 1000);
  });
}

// Using Promises
step1()
  .then(() => step2())
  .then(() => step3())
  .then(() => steps4())
  .then(() => {
    console.log("All steps of callback completed");
  })
  .catch((err) => {
    console.log("Error: ", err);
  });
  








const cart =["shoes","pant","kurta","tshirt","trouser"];

function Product(name,price){
    this.name =name;
    this.price=price;
 
    this.displayProduct= function(){
        console.log(`Product: ${this.name}`);
        console.log(`price: ${this.price.toFixed(2)}`);
    };

    this.calculateTOtal =function(saleTax){
        return this.price +(this.price * saleTax);
    }

}
const saleTax= 0.05;

const Product1 =new Product("shirt",19.99);
const Product2 =new Product("pant",12.99);
const Product3 =new Product("kurta",190.99);
Product1.displayProduct();
Product2.displayProduct();
Product3.displayProduct();
