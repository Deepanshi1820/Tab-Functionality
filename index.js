
let bt1 = document.querySelector('.btn1');
let value = document.querySelector('#text');


let homeContent = "Hello From Tab 1";
let profileContent = "Hello From Tab 2";
let settingsContent = "Hello From Tab 3";
let subscriptionsContent = "Hello From Tab 4";

bt1.addEventListener("click", () => {

    
    value.innerHTML = homeContent;
    value.classList.add('property');
   


});

let bt2 = document.querySelector('.btn2');

bt2.addEventListener("click", () => {

    
    value.innerHTML = profileContent;
     value.classList.add('property');


});

let bt3 = document.querySelector('.btn3');

bt3.addEventListener("click", () => {

   
    value.innerHTML = settingsContent;
     value.classList.add('property');

});

let bt4 = document.querySelector('.btn4');

bt4.addEventListener("click", () =>{

    value.innerHTML = subscriptionsContent;
        value.classList.add('property');
} );






