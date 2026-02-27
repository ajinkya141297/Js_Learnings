
/*
 WeakSet vs WeakMap in JavaScript

  That hold weak references to their values/keys.
  weak referance means js garbage collector that can remove refered object if nothing is in program 
  which helps in prevent memory leak.
 introduce with ES6
   
 
1. WeakSet ===>  Objects are held weakly.
 It's storing key-value pairs where the keys must where both the key and value can be objects.
 
 WeakMap allows the keys to be weakly referenced. This means that if there are no other references to a key object,
  it can be garbage-collected.

  
2. WeakMap ==>  Keys are held weakly.
 A WeakMap is a collection of key-value pairs, where key must can be objects Values can be anything.
  
  A WeakSet is a collection of unique objects. Similar to WeakMap allows the objects to be weakly referenced, 
  which means they can be garbage-collected if there are no other references to them.  
*/
//set 
//it contaion only unique values
//objects

//async probraming
//callback,promises ,Async/Await

const dates=[
    {name:"ajay", profession:"software engg"},
    {name:"anjinkay", profession:"software engg"}
]

function getdata(){
    setTimeout(() =>{
        let output="";
        dates.forEach((Data,index)=>{
 output += `<li> ${dates.name} </li>`
         })
         document.body.innerHTML=output
    },1000)
}
getdata({name:"vivkek", profession:"software engg"});