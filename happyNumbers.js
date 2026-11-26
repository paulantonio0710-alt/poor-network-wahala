function happyNumbers(number){
    let state = false;
    let count = 0
    while(count < 20){
        count++
        newNum = 0
        for(; number > 0;){
        digit = number % 10;
        squared = digit ** 2;
        newNum += squared;
        number = Math.floor(number/10);
        }
        number = newNum;
    }
    if(number == 1){
        state = true;
    }
    return state;
    
}
console.log(happyNumbers(130))
