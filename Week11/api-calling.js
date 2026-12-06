
//now this is a code which is dependent on other system
// so we need to apply try cathc

//does not exist -> error

// const data = fetch('https://jsonplacehoder.typicode.com/posts/1')
//     .then((data)=>{
//         return data.json()
//     })
//     .then((data) => {
//         console.log(data)
//     })
//     .catch((err) => {
//         console.log('something went wrong!')
//     })

async function getData(){
    try{
        const data = await fetch('https://jsonplacehoder.typicode.com/posts/1')
        const output = await data.json();
        console.log(output)
    }
    catch(err){
        console.log('something went wrong 2')
    }
    
}

getData();

const obj1 = {
    key1: 'val',
    // key2: {
    //     key3: 'val'
    // }
}

if(obj1 && obj1.key2){
    console.log(obj1.key2.key3)
}

if(obj1?.key2){
    console.log(obj1.key2.key3)
} 