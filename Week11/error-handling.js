try{
    const abcd = 10; //we cannot update this 
    // abcd = 20; //ideally this is not a code which needs to be ahndled, 
    //we intentially created this situation
    //dicey 

    if(abcd > 20){
        //this is somethign which is practically impossible for my code base 
        //throw error

        //class invoke -> error pass 
        throw new Error({
            errorType: '100',
            message: 'Immediate report to Developers: some system error: recheck database'
        }) //message

        //not executed
    }
    //i can introduce errors as well

}
catch(err){
    if(err.errorType == '100'){
       console.log('urgent error')
    }
    else if(err.errorType == '101'){
        console.log('needs to be checked on: not urgent')
    }
    console.log('in the catch block')
    //populate the error in that service -> 
}
finally{
    console.log('works')
    //its there to plan some kind of a cleanup -> 
        //residue values clear up -> 
    //this block is executed irrespective whether we entered the catch or not
}
// midddle break 

console.log('this this this')

//when I run the code -> it ends very abruptly -> 
//the way we are getting the errror -> it leads to a breakdown 

//how to handle errors properly???

// someFunc() //???? errror runtime error  -> undefined() -> error 

var someFunc = function(){
    console.log('I am func')
}

