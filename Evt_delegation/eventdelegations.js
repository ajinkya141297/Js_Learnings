// const addCardBtn = document.querySelector('.add-card');  
// const container = document.querySelector('.containers'); 

// let count = 1;

// addCardBtn.addEventListener('click', () => {
//     const newCard = document.createElement('div');
//     newCard.classList.add('card');
//     newCard.innerText = count++;
//     container.append(newCard);
// }); 


let list = document.querySelector(".list");

   list.addEventListener ("Click", function(e) {
    if(e.target.tagName=="LI"){
 console.log("clicked iteam :-" , e.targrt.textContext)
    }
    })
    
/*



    })
Event delegation is a technique in JavaScript that allows you to add a single event listener
     to a parent element instead of adding event listeners to individual child elements. 

 */