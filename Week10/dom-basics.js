

//there are three basic selectors out there

// tag selector
// class selector
// id selector 

//document global object which is present
//it contains a lot of things about our html, browser
const h1Element = document.getElementsByTagName('h1')
console.log(h1Element[0].textContent);
h1Element[0].textContent = 'Naman Jindal' //modified it

const pspecialElement = document.getElementById('pspecial');
console.log(pspecialElement.textContent)

const randomClassElem = document.getElementsByClassName('random');
console.log(randomClassElem)

//2 combination -> querySelector (single) and querySelectorAll 

const h1Element2 = document.querySelector('h1');
const pspecialElement2 = document.querySelector('#pspecial');
const randomClassElem2 = document.querySelector('.random');
console.log(h1Element2.textContent);
console.log(pspecialElement2.textContent);
console.log(randomClassElem2.textContent);

const h1Element3 = document.querySelectorAll('h1');
const pspecialElement3 = document.querySelectorAll('#pspecial');
const randomClassElem3 = document.querySelectorAll('.random');
console.log(h1Element3)
console.log(pspecialElement3)
console.log(randomClassElem3)

h1Element2.textContent = 'abcd'

// 2000 lines of
//prefer querySelector and querySelectorAll over the others kyu??
// nodeList works/is more comptabile than htmlCollection
//nodelist is literally works like an array, but htmlcolleciton
//fails to work like an array in a lot of situations

console.log(h1Element2.textContent) //correct current result

//direct values -> reference -> 
//reference -> if at any point even they change they will 
//alwys return the latest and the new value.

h1Element3[0].style.color = 'red'

const btnElem = document.querySelector('#btn-1')

btnElem.addEventListener('click', () => {
    console.log('trigger this function for me')
    if(h1Element3[0]){
        h1Element3[0].style.color = 'purple'
    }

}) //call

//js already present -> 
btnElem.addEventListener('dblclick',() => {
    console.log('doubly doubly clickled')
} )

function normalFunc(){
    console.log('I am normal')
}

const arrowFunc = () => {
    console.log('I am arrow')
}

const arr1 = [1,2,3,45,5,6,7];
//callback -> higher frder functions 
arr1.map(()=>{

})

//hiugher
// function customMap (cb){

// }


// function customAddEventListener(type, cb){
//         if(type === 'click'){
//             cb()
//         }
//         if(type === 'doubleCLick')
// }


//---------------------

const warningDisplayElement = document.querySelector('#warning-label');
const toggleButtonElement = document.querySelector("#toggle-btn");

const btnContainerElement = document.querySelector("#btn-container");


//rather than creating three event listeners you created one event listener which is able to manage 
//other 
btnContainerElement.addEventListener('click', (e) => {
    if(e.target.textContent === 'Show Details'){
        // console.dir(e.target)
        console.log('Show details is clicked')
    }
    else if(e.target.textContent === 'Hawww'){
        console.log('Hawww')
    }
    else{
        console.log('Haahahhaah')

    }
})

//why this worked??? because all buttons were present inside that big div. 

//e.target of that element ==== document.querySelector over that element
// we are able to get the value fo the element on the basis of what user clicked on the runtime,


toggleButtonElement.addEventListener('click', (e)=> {
    e.stopImmediatePropagation(); //do not send it further
    // console.log(warningDisplayElement.style.display )
    // if(warningDisplayElement.style.display === "none"){
    //     warningDisplayElement.style.display = "block"//css property 
    //     toggleButtonElement.textContent = "Hide Details"
    // }
    // else{
    //     warningDisplayElement.style.display = "none"//css property 
    //     toggleButtonElement.textContent = "Show Details"
    // }
    console.log(e.target.textContent)
})


//browsers default mechanism upon clciking submit button within a form is to referehs the page 
// but we need to stop that, we need to prevent the form from getitn submitted. 

//why>???so that we can validate the input

// we need to validate if the user is submitting the input empty

// const contentElement = document.querySelector('#content')
// const contentErrorElement = document.querySelector('#content-error')

const formElement = document.querySelector('form');
formElement.addEventListener('submit', (e)=> {
    e.preventDefault(); //whatever are the default functioanltiies which are availabel wuth form 
    // do not execute them

    const formData = new FormData(formElement);
     console.log(formData.get('name'));

    // if(contentElement){
    //     if(!contentElement.value){
    //         contentErrorElement.style.display = 'inline';
    //         contentElement.style.outline = '2px solid red'
    //     }
        
    // }

})


/// innerHtml, innerText, textContent -> textContent -> 