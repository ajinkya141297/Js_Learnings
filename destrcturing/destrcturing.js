
const colors=['red','blue','green','white','pink','black'];

// with out desctructiong
// const color2=colors[1]; //blue
// const color3=colors[3]; //white
// const color4=colors[5]; //pink


//destrcturing ==> more  convenient way to unpack values from arrays or extract properties
//  from objects into distinct variables — all in a single line.

 const [a,b,c,d,e,f]=colors ;



 const colors1 = ['red', 'blue', 'green'];

 // Destructuring the array into individual variables

 //const { 3: color4, 5:color5 } =colors; // destrcturing as per index
 const [firstColor, secondColor, thirdColor] = colors1;
 
 console.log(firstColor);  // Output: red
 console.log(secondColor); // Output: blue
 console.log(thirdColor);  // Output: green
 
// object destrcturing
const person = {
  name: 'John',
  age: 30,
  country: 'USA'
};

// Destructuring the object into individual variables
const { name, age, country } = person;

console.log(name);    // Output: John
console.log(age);     // Output: 30
console.log(country); // Output: USA







function printcolor (colorsArray){
    console.log(colorsArray);
};
printcolor(colors);

const user={
    name: "ajinkya",
    age:"28",
    address:{
        city:"kolhapur",
        state:"Maharashtra"
    },
}

//const {name, age}= user;  
//
// const {name:username, age:userAge}= user;    // here user namer is defined as username

// if we want to desctrctue object within object use object symbol{}

//const { address: {city} } = user; // used foe assign object city

//const { address: {city},address: {state} }= user;  // for getting object within object we use

function intro({age,name}){
    console.log(age,name);
}
intro(user);




// promises
function getWeatherData() {
    return new Promise((resolve, reject) => {
      const apiKey = 'your-api-key';
      const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&amp;q=London`;
  
      fetch(apiUrl)
        .then(response => {
          if (response.ok) {
            return response.json();
          } else {
            throw new Error('Unable to fetch weather data.');
          }
        })
        .then(data => {
          resolve(data);
        })
        .catch(error => {
          reject(error);
        });
    });
  }
  