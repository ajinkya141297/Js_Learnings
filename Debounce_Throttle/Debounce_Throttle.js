
// Debouncing and Throttling are two important techniques used to optimize the performance of events that
//  fire frequently
//  (such as scroll, resize, or keypress) in JavaScript. 
//Throttling and debouncing are techniques used to control the rate at which a function is invoked.

//used to control event execution on browser

/*
1. 
Debouncing is a technique used to ensure that a function is only executed after a certain amount of time has passed 
since the last time the function was invoked. 

Debouncing is a technique that delays the execution of a function until a certain amount of time has passed,
since the last event's occurrence.


eg in case of mobile phone if user does not thouches screen for define period (in active) ,
then phone will go to sleep sleep mode. 
*/

//Q suppose we have search input field then it on change event  Every keystroke triggers a new API call.
 //this will solws application / slow downn
  
 function debounce(callback,delay){
    return 
 }

/*
2. Throttling:
throttling is number of times a function is executed over a certain time period.
Throttling is a technique where a function is executed at regular intervals, 
no matter how often the event is fired.

In throttling, the function is executed at a fixed interval

eg .in case  of throttling pop-up message  will show time after regular interval during on line exam 
    after inactivity of certain time accout get logout/ mobile goes into sleep mode.\
    banking apps goes logout 

*/

//  Throttling example
//  eg. instagram ,twitter. facebook, youtube
//  Imagine you have a web page with a scrolling event that triggers some action,
//  like loading more content. Without throttling, if the user scrolls quickly, 
//  the action might be triggered multiple times in rapid succession. which affect perfomance alos.

//  Throttling ensures that the action is executed at a fixed interval.


///Ques ==>  Create buttom UI adds debouncing as follows
//                   ==> show button press X times,  every time button is pressed
//                  ==>  increase "triggred  Y times", count after 1sec of debounce


