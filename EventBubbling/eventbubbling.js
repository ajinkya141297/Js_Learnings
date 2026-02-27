/**
 * Event bubbling is a fundamental concept in JS that describes how events propagate through the DOM
 * When an event occurs on  element, it doesn't  affect just that element; it "bubbles up" with ancestors.
 * 
 * Event bubbling (top to bottom)  : event starts bubbling up Bubble Up 
 *   child → parent → grandparent → document /// inner → outer
 * 
 *  Capturing  (bottom to top ): the event starts from the top of the DOM tree  and goes to down  of target element
 *  document → parent → child (target)//// outer → inner
 * 
 * stop Propagation, Immediate Propagation & Prevent Default
 * 
 * event.stopPropagation(): Prevents the event from propagating further (either in capturing or bubbling).
 *                       that is passing from parent to child vizs
 *  Stops the event from bubbling or capturing any further action into the DOM.
 * 
 * 
 * event.stopImmediatePropagation(): Stops the event from propagating and 
 * 
 * event.preventDefault():  Stops the default action of an element.
 * Prevents the default action when requied to ensure smooth experiance.
 * 
 * 
 *      Prevents the default action associated with the event that current only
 *            execuate not concedring bubbling or capturing
 */

//Event capturing can't happen until the third argument of
//  addEventListener() is set to the Boolean value of true as shown below (default value is false).


document.querySelector("#grandparent")
  .addEventListener('click', (evt) => {
    console.log("Grandparent Clicked!");
   // evt.stopPropagation();
  },true);       // true capturing

  document.querySelector("#parent")
  .addEventListener('click', (evt) => {
    console.log("Parent Clicked!");
  },true);    //false bubbling

  document.querySelector("#child")
  .addEventListener('click', (evt) => {
    console.log("Child Clicked!");
   
  },true);      //false bubbling