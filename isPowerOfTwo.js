function isPowerOfTwo(number){
    let state = false;
    for(let count = 0; count <= 10; count++){
        if(2 ** count == number){
            state = true;
        }
    }
    return state;
}
console.log(isPowerOfTwo(64));
