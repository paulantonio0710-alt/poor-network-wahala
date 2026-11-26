function isPalindrome(number){
    let state = false;
    let reverse = 0;
    let savedNumber = number;
    for(; number > 0;){
        let digit = number % 10;
        reverse = reverse * 10 + digit;
        number = Math.floor(number / 10);
    }
    if(reverse == savedNumber){
        state = true;
    }
    return state;
}
console.log(isPalindrome(-121));
