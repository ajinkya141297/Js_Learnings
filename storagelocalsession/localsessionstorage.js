

/* 

storaged in local & session  are used to optimize perfomance & speed of website/ app


 localStorage
localStorage allows you to store data with no or having expiration time.
 Data persists even if the browser is closed and reopened. data will remain in the browser until removed


sessionStorage
sessionStorage is similar to localStorage, but the data is only available for the duration of the page session.
   A session ends when the browser or tab is closed.


 Cookies
   Cookies are small pieces of data stored in the browser,size (about 4KB)
   document.cookie = "username=JohnDoe; 
   Use them for client-server communication, such as storing authentication tokens or user sessions.  
   //document.cookie = "username=John Doe; expires=Thu, 18 Dec 2013 12:00:00 UTC";

storage api follows same-origin polices
same-origin policy is security concept in web browsers that restricts how documents or 
scripts loaded from one origin to another origin.

this policy ensures that data stored by a website can only be accessed by pages from the same origin
 (domain, protocol, and port).
1. Protocol –  (e.g., http, https)
2. Host        (e.g., example.com) ..flipkart.com   address...com
4. Port   :                         Port 80: The default port for HTTP.
                                    Port 443: The default port for HTTPS.


 some travling website  storage last search, 
 last travlling journey, recant vistied city /selected 
 
localStorage.setItem(key, value) – Store data in Local Storage.
sessionStorage.getItem(key) – Retrieve data from Local Storage.
.removeItem(key) – Remove a specific item from Local Storage.
.clear() – Clear all data in Local Storage.
.length – Get the number of items stored in Local Storage.

*/ 

let user={
    name:"ajinkya",
    age:27
}
localStorage.setItem("user",JSON.stringify(user)); 

JSON.parse(localStorage.getItem("user")); // ==>{name:"ajinkya",age:27}
// 
// ***************************************************************
//  ==> JSON.stringify userd to stored value in object 
//  ==> JSON.parse() to convert text into a JavaScript object
//**************************************************************** */
console.log(user)  // ==>{name:"ajinkya",age:27}
console.log(user.name) //==>ajinkya

sessionStorage.setItem("user",JSON.stringify(user)); 

const userdata=JSON.parse(sessionStorage.getItem("user"));

console.log(userdata)