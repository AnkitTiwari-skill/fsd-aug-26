

//there are three basic selectors out there

// tag selector
// class selector
// id selector 

//document global object which is present
//it contains a lot of things about our html, browser
const h1Element = document.getElementsByTagName('h1') as HTMLCollectionOf<HTMLElementTagNameMap['h1']>
console.log(h1Element[0]?.textContent);
if(h1Element[0]?.textContent){
    h1Element[0].textContent = 'Naman Jindal' //modified it
}

const pspecialElement = document.getElementById('pspecial') as HTMLParagraphElement | null;
console.log(pspecialElement?.textContent)

const randomClassElem = document.getElementsByClassName('random');
console.log(randomClassElem)

//2 combination -> querySelector (single) and querySelectorAll 

const h1Element2 = document.querySelector('h1');
const pspecialElement2 = document.querySelector('#pspecial');
const randomClassElem2 = document.querySelector('.random');
console.log(h1Element2?.textContent);
console.log(pspecialElement2?.textContent);
console.log(randomClassElem2?.textContent);

const h1Element3 = document.querySelectorAll('h1');
const pspecialElement3 = document.querySelectorAll('#pspecial');
const randomClassElem3 = document.querySelectorAll('.random');
console.log(h1Element3)
console.log(pspecialElement3)
console.log(randomClassElem3)

if(h1Element2?.textContent){
    h1Element2.textContent = 'abcd'
}

// 2000 lines of
//prefer querySelector and querySelectorAll over the others kyu??
// nodeList works/is more comptabile than htmlCollection
//nodelist is literally works like an array, but htmlcolleciton
//fails to work like an array in a lot of situations

console.log(h1Element2?.textContent) //correct current result

//direct values -> reference -> 
//reference -> if at any point even they change they will 
//alwys return the latest and the new value.
console.log(h1Element3[0]?.style.color)
if(h1Element3[0]){
    h1Element3[0].style.color = 'red'
}

const emailInput = document.querySelector('#email') as HTMLInputElement | null;

//by default wo ek generic html element -> properties
console.log(emailInput?.value); //fatt na jaye